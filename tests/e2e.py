"""Browser test: onboarding, every screen, offline mode. Run: python3 -I tests/e2e.py <app_dir>"""
import sys, subprocess, time, json
from playwright.sync_api import sync_playwright
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8765', '-d', sys.argv[1]], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1); errors = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']); ctx = b.new_context(viewport={'width':390,'height':844}, permissions=['microphone']); pg = ctx.new_page()
        pg.on('pageerror', lambda e: errors.append(str(e))); pg.on('console', lambda m: m.type=='error' and errors.append(m.text))
        pg.on('dialog', lambda d: d.accept())
        act = lambda a, arg=None: pg.locator(f'[data-action="{a}"]' + (f'[data-arg="{arg}"]' if arg is not None else '')).first.click()
        # Irbis tips stay off in the long flow so they never cover a button; they get their own check at the end
        ctx.add_init_script("localStorage.getItem('englishka-helper') || localStorage.setItem('englishka-helper', JSON.stringify({off: true, seen: {}})); localStorage.setItem('englishka-tour', '1')")
        ctx.add_init_script("""window.webkitSpeechRecognition = window.SpeechRecognition = class {
            start(){ setTimeout(()=>{ this.onstart(); const t=(document.getElementById('target')||{}).textContent||'hello';
              const r=[{transcript:t}]; r.isFinal=true; this.onresult({resultIndex:0,results:[r]}); this.onend(); },50) }
            stop(){} abort(){} };""")
        def home(n):
            act('nav','today')
            if n=='today': return
            if n in ('library','me','settings'): act('nav', n)
            elif n=='skills': act('nav','me'); act('nav','skills')
            elif n=='course': act('nav','library'); act('nav','more'); act('nav','course')
            else: act('nav','library'); act('nav', n)
        course = lambda: home('course')
        pg.goto('http://localhost:8765/')
        # first-launch intro opens before the language screen; Skip lands on the theme choice, Start closes it for good
        pg.wait_for_selector('[data-testid="intro"]'); pg.click('[data-intro="skip"]'); pg.click('[data-theme="dark"]'); assert pg.evaluate("document.documentElement.classList.contains('dark')")
        pg.click('[data-theme="light"]'); pg.click('[data-intro="next"]'); pg.wait_for_selector('[data-testid="intro"]', state='detached')
        act('lang','ru')
        act('goalDone'); act('test')
        for _ in range(12): act('skip')
        act('listenSkip')
        assert 'A1' in pg.inner_text('#app'); act('toPlan'); act('diagDone'); act('begin'); pg.screenshot(path='/tmp/today.png')
        pg.evaluate('navigator.serviceWorker.ready'); time.sleep(1)
        ctx.set_offline(True); srv.terminate(); srv.wait(); pg.reload(); pg.wait_for_selector('[data-testid="nav-today"]')
        course(); act('lesson','A1-be'); pg.screenshot(path='/tmp/lesson.png'); act('quizLesson')
        lessons = pg.evaluate("fetch('data/lessons.json').then(r=>r.json())"); L = lessons[0]
        answers = {q['q']:q['a'] for q in L['quiz']}
        for i in range(30):
            if pg.locator('h1', has_text='%').count(): break
            if i >= 11: assert pg.locator('[data-testid="retry"]').count()==1  # missed items come back once at the end
            if pg.locator('.question').count() and not pg.locator('input[name=v]').count():
                q = pg.inner_text('.question'); pg.get_by_role('button', name=answers[q], exact=True).click()
            elif pg.locator('[data-action="checkBuild"]').count():
                hint = pg.inner_text('.card .muted'); s = next(e['en'] for e in L['examples'] if e['ru']==hint)
                for w in s.split(' '): pg.locator('[data-action="word"]').filter(has_text=w).first.click() if False else pg.locator('[data-action="word"]').get_by_text(w, exact=True).first.click()
                act('checkBuild')
            elif 'Переведи' in pg.inner_text('#app'):
                h = pg.inner_text('.question'); pg.fill('input[name=v]', next(e['en'] for e in L['examples'] if e['ru']==h)); pg.locator('form .btn').click()
            else:
                pg.fill('input[name=v]', 'wrong'); pg.locator('form .btn').click()
            act('advance')
        assert '82%' in pg.inner_text('h1'), pg.inner_text('h1')
        act('nav','today'); assert pg.locator('.is-done').count()==1 and pg.locator('#app [data-action="nav"][data-arg="share"]').count()==1
        home('words')
        if pg.locator('[data-action="wpick"]').count(): act('wpick','0')
        else: pg.fill('.wstage input[name=v]','x'); pg.locator('.wstage form .btn').click()
        pg.screenshot(path='/tmp/word.png'); pg.locator('[data-action="grade"]').first.click()
        home('speak'); act('showAll'); act('text','T1'); act('textQuiz')
        for _ in range(3): act('pick','0'); act('advance')
        home('speak'); act('showAll'); act('dialog','D1'); act('dialogQuiz'); act('pick','0'); act('advance'); home('speak'); act('task','A1-be'); act('rec'); time.sleep(1); act('rec'); pg.wait_for_selector('audio')
        # speaking studio: saved recordings, recognition, offline notice
        assert pg.locator('.offline').count()==1
        home('speak'); act('nav','lab'); pg.wait_for_selector('#recList audio')
        act('rec'); time.sleep(11); act('rec'); pg.wait_for_function("document.querySelectorAll('#recList audio').length==2")
        assert pg.evaluate("JSON.parse(localStorage['englishka-v1']).days[Core.dayStr()].done.speak")
        act('recoPhrase'); pg.wait_for_function("document.getElementById('heard').textContent.includes('10 / 10')")
        pg.screenshot(path='/tmp/lab.png', full_page=True)
        act('delRec'); pg.wait_for_function("document.querySelectorAll('#recList audio').length==1")
        # translation switch in the speaking studio
        home('speak'); act('nav','lab'); assert pg.locator('.tr').count()==0
        pg.check('input[data-toggle="showTr"]'); assert pg.locator('.tr').count()>=10
        pg.uncheck('input[data-toggle="showTr"]'); assert pg.locator('.tr').count()==0
        # teacher review feeds the metrics
        home('teacher'); pg.fill('input[name=who]','Aigerim <i>')
        for k in ('speaking','pronunciation','grammar','writing'): pg.select_option(f'select[name={k}]','8')
        pg.select_option('select[name=level]','B2'); pg.locator('form .btn').click(); assert 'Aigerim <i>' in pg.inner_text('#app')
        home('skills'); txt = pg.inner_text('#app'); assert '8 / 10' in txt and '5.5–6.5' in txt
        # progress card as a picture
        home('share'); pg.wait_for_selector('img.progressCard')
        act('per','7'); assert pg.locator('[data-action="per"][data-arg="7"].primary').count()==1; pg.wait_for_selector('img.progressCard')
        with pg.expect_download() as dl: act('saveCard')
        dl.value.save_as('/tmp/progress.png')
        # saves made before this version are kept
        pg.evaluate("(()=>{const s=JSON.parse(localStorage['englishka-v1']);delete s.reviews;delete s.showTr;localStorage['englishka-v1']=JSON.stringify(s)})()"); pg.reload()
        pg.wait_for_selector('[data-testid="nav-today"]')
        # time setting changes the plan
        count = lambda: (home('today'), pg.locator('.steps li').count())[1]
        home('settings'); act('minutes','15'); assert count()==2
        home('settings'); act('minutes','180'); assert count()==6
        home('settings'); act('minutes','60'); assert count()==4; pg.screenshot(path='/tmp/today.png', full_page=True)
        act('planGo','review'); assert pg.locator('h1').count()==1
        # old saves measured in hours are kept
        pg.evaluate("(()=>{const s=JSON.parse(localStorage['englishka-v1']);delete s.minutes;s.hours=2;localStorage['englishka-v1']=JSON.stringify(s)})()"); pg.reload()
        pg.wait_for_selector('[data-testid="nav-today"]'); home('settings'); assert pg.locator('[data-action="minutes"][data-arg="120"].primary').count()==1
        home('library'); pg.screenshot(path='/tmp/library.png', full_page=True); act('shelf','A'); assert pg.locator('[data-action="lesson"]').count()==17
        home('library'); act('pack','shop'); assert pg.locator('[data-action="say"]').count()==30; pg.screenshot(path='/tmp/pack.png')
        home('skills'); act('sim','120'); act('months','3'); assert 'IELTS' in pg.inner_text('#app'); pg.screenshot(path='/tmp/skills.png', full_page=True)
        home('settings'); assert pg.locator('[data-action="audioAll"]').count() == 1; pg.screenshot(path='/tmp/me.png', full_page=True); act('intro'); pg.wait_for_selector('[data-testid="intro"]'); pg.keyboard.press('Escape'); pg.wait_for_selector('[data-testid="intro"]', state='detached'); act('lang','kk'); assert 'Баптау' in pg.inner_text('h1')
        # B1 learner sees only English
        pg.evaluate("(()=>{const s=JSON.parse(localStorage['englishka-v1']);s.level='B1';s.known='A2';localStorage['englishka-v1']=JSON.stringify(s)})()")
        pg.reload(); pg.wait_for_selector('[data-testid="nav-today"]')
        import re
        for n in ('today','library','words','speak','me','mock','goal'):
            (act('nav','today'), act('nav','mock') if n=='mock' else act('nav','goal')) if n in ('mock','goal') else home(n); txt = pg.inner_text('body'); assert not re.search('[А-Яа-яӘәҚқ]', re.sub('Русский|Қазақша','',txt)), (n, txt[:300])
        for sk in ('listening','reading','writing','speaking'):
            act('skill',sk); txt = pg.inner_text('body'); assert not re.search('[А-Яа-яӘәҚқ]', re.sub('Русский|Қазақша','',txt)), (sk, txt[:300])
        act('nav','today'); act('nav','settings'); txt = pg.inner_text('body'); assert not re.search('[А-Яа-яӘәҚқ]', re.sub('Русский|Қазақша','',txt)), txt[:300]
        # every lesson and text opens, then pass the A1 level test and move to A2
        ids = [l['id'] for l in lessons]
        pg.evaluate("(()=>{const s=JSON.parse(localStorage['englishka-v1']);s.level='C2';localStorage['englishka-v1']=JSON.stringify(s)})()"); pg.reload()
        for i in ids: course(); act('lesson', i); assert pg.locator('[data-action="quizLesson"]').count()==1, i
        for n in range(1,37): home('speak'); act('showAll'); act('text', f'T{n}'); assert pg.inner_text('h1')
        pg.evaluate("""ids=>{const s=JSON.parse(localStorage['englishka-v1']);s.level='A1';s.from='A1';s.known='zero';s.ui='ru';
          ids.filter(i=>i.startsWith('A1')).forEach(i=>s.lessons[i]={score:100,passed:true});localStorage['englishka-v1']=JSON.stringify(s)}""", ids)
        pg.reload(); course(); act('final','A1')
        all_q = {q['q']:q['a'] for l in lessons for q in l['quiz']}
        for _ in range(25): pg.get_by_role('button', name=all_q[pg.inner_text('.question')], exact=True).click(); act('advance')
        assert pg.evaluate("JSON.parse(localStorage['englishka-v1']).level")=='A2'
        # the day card opens by itself after the last step, in every mode
        pg.evaluate("(()=>{const s=JSON.parse(localStorage['englishka-v1']);s.days={};localStorage['englishka-v1']=JSON.stringify(s)})()"); pg.reload()
        home('settings'); act('tone','rude'); assert pg.evaluate("JSON.parse(localStorage['englishka-v1']).tone")=='rude'
        home('today')
        for _ in range(8):
            if pg.locator('[data-action="done"]').count()==0: break
            pg.locator('[data-action="done"]').click()
        pg.wait_for_selector('#cardBox img'); assert pg.locator('[data-action="saveCard"]').count()==1
        pg.screenshot(path='/tmp/day.png', full_page=True)
        pg.locator('#cardBox img').screenshot(path='/tmp/daycard.png')
        home('today'); assert pg.locator('[data-action="nav"][data-arg="day"]').count()==1
        act('toneNext'); assert pg.evaluate("JSON.parse(localStorage['englishka-v1']).tone")=='normal'
        # a finished test lists every mistake with the right answer
        home('settings'); act('test')
        for _ in range(12): act('skip')
        act('listenSkip')
        assert pg.locator('.miss').count()==12; pg.locator('summary', has_text='(12)').click(); pg.screenshot(path='/tmp/result.png', full_page=True)
        # the placement result can be sent back as text: per-level scores and one mark per item
        pg.evaluate("Object.defineProperty(navigator,'share',{value:undefined,configurable:true}); navigator.clipboard.writeText=t=>{window._clip=t;return Promise.resolve()}")
        pg.fill('form[data-form=tester] input[name=name]','Dana'); pg.select_option('form[data-form=tester] select[name=level]','B1'); pg.locator('form[data-form=tester] .btn').click()
        pg.wait_for_function("window._clip"); clip = pg.evaluate("window._clip")
        assert pg.locator('#cardBox img.progressCard').count()==1
        assert 'Tester: Dana · own level: B1' in clip and 'A1 ------------' in clip and 'Listening: skipped' in clip, clip
        assert pg.evaluate("JSON.parse(localStorage['englishka-v1']).tester.name")=='Dana'
        course(); pg.screenshot(path='/tmp/course.png')
        # resources: add, reject a script link, keep after reload, delete
        home('res')
        pg.locator('details').last.evaluate('d=>d.open=true'); pg.fill('input[name=title]','My channel'); pg.fill('input[name=url]','youtube.com/@x'); pg.locator('form .btn').click()
        assert pg.locator('a[href="https://youtube.com/@x"]').count()==1
        pg.locator('details').last.evaluate('d=>d.open=true'); pg.fill('input[name=title]','bad'); pg.fill('input[name=url]','javascript:alert(1)'); pg.locator('form .btn').click()
        pg.reload(); home('res'); pg.locator('details').last.evaluate('d=>d.open=true'); assert pg.locator('[data-action="delRes"]').count()==1
        assert pg.locator('a[href^="javascript"]').count()==0; pg.screenshot(path='/tmp/res.png'); act('delRes')
        pg.locator('details').last.evaluate('d=>d.open=true'); assert pg.locator('[data-action="delRes"]').count()==0
        # tests: word test, weekly check, retake does not lower the level
        for kind in ('vocab','weekly'):
            home('tests'); act(kind)
            if kind == 'weekly': act('predict','80')   # the guess before the check
            seen_why = False
            while pg.locator('[data-action="pick"]').count():
                act('pick','0'); seen_why = seen_why or pg.locator('.feedback .why').count() > 0; act('advance')
            assert '%' in pg.inner_text('h1')
            if kind == 'weekly':
                assert seen_why, 'a wrong grammar answer shows why the right answer fits'
                assert pg.locator('.nudge').filter(has_text='80%').count() == 1, pg.inner_text('#app')[:300]
        home('tests'); act('test')
        for _ in range(12): act('skip')
        act('listenSkip')
        assert pg.evaluate("JSON.parse(localStorage['englishka-v1']).level")=='A2'
        # a retake can lower the level, but only when the learner says so
        act('setLevel','A1'); assert pg.evaluate("JSON.parse(localStorage['englishka-v1']).level")=='A1'
        pg.evaluate("(()=>{const s=JSON.parse(localStorage['englishka-v1']);s.level='B1';localStorage['englishka-v1']=JSON.stringify(s)})()"); pg.reload()
        home('tests'); act('test')
        for _ in range(12): act('skip')
        act('listenSkip')
        assert pg.locator('[data-action="setLevel"][data-arg="A1"]').count()>=1; pg.locator('[data-action="setLevel"].huge').click()
        assert pg.evaluate("JSON.parse(localStorage['englishka-v1']).level")=='A1'
        pg.evaluate("(()=>{const s=JSON.parse(localStorage['englishka-v1']);s.level='A2';localStorage['englishka-v1']=JSON.stringify(s)})()"); pg.reload()
        pg.screenshot(path='/tmp/tests.png', full_page=True)
        home('core'); pg.locator('summary').first.click(); pg.screenshot(path='/tmp/core.png')
        home('me'); pg.screenshot(path='/tmp/me.png', full_page=True)
        # progress by skills: 'what I can do' with a share button for a passed skill, memory, a friend challenge
        assert pg.locator('.cdcard .cdrow').count()==25 and pg.locator('[data-action="duoInvite"]').count()==1
        act('nav','today'); pg.screenshot(path='/tmp/today.png')
        pg.evaluate("(()=>{const s=JSON.parse(localStorage['englishka-v1']);s.level='B1';localStorage['englishka-v1']=JSON.stringify(s)})()"); pg.reload()
        for n in ('core','tests','res'):
            home(n); txt = pg.inner_text('body'); assert not re.search('[А-Яа-яӘәҚқ]', txt), (n, txt[:300])
        # upper levels and the new practice screens
        pg.evaluate("(()=>{const s=JSON.parse(localStorage['englishka-v1']);s.level='C1';s.from='C1';s.known='B2';localStorage['englishka-v1']=JSON.stringify(s)})()"); pg.reload()
        xp = lambda: pg.evaluate("JSON.parse(localStorage['englishka-v1']).xp")
        for n in ('library','more','skills','teacher','share','cards','writing','talk','challenges','awards'):
            home(n); txt = pg.inner_text('body'); assert not re.search('[А-Яа-яӘәҚқ]', txt), (n, txt[:300])
        home('cards'); before = xp(); act('reveal'); pg.screenshot(path='/tmp/card.png'); act('gradeF','1'); assert xp() > before
        home('writing'); pg.fill('textarea[name=text]', 'i think he dont care. ' * 3); pg.locator('form .btn').click()
        assert pg.locator('[data-action="copyAi"]').count()==1 and 'capital' in pg.inner_text('#app'); pg.screenshot(path='/tmp/writing.png', full_page=True)
        assert pg.evaluate("JSON.parse(localStorage['englishka-v1']).writings.length")==0
        pg.fill('textarea[name=text]', ' '.join(['Practice helps because it builds memory.']*40)); pg.locator('form .btn').click()
        assert pg.evaluate("JSON.parse(localStorage['englishka-v1']).writings.length")==1
        home('talk'); act('timer','60'); time.sleep(1.5); assert pg.inner_text('#clock') in ('0:59','0:58'); act('nextQ'); pg.screenshot(path='/tmp/talk.png', full_page=True)
        home('challenges'); before = xp(); act('habit','phone'); act('taskDone','mirror'); assert xp()==before+40
        home('awards'); pg.fill('textarea[name=why]', 'Remote job <b>x</b>'); pg.locator('form .btn').click()
        assert 'Remote job <b>x</b>' in pg.inner_text('#app'); pg.screenshot(path='/tmp/today.png', full_page=True)
        home('awards'); pg.screenshot(path='/tmp/awards.png', full_page=True)
        # mock part with the exam timer, Part 3 linked to the Part 2 card, mistakes logged by task type
        act('nav','today'); act('nav','mock')
        if pg.locator('[data-action="mockStart"]').count(): act('mockTimer'); act('mockStart')
        elif not pg.evaluate("JSON.parse(localStorage['englishka-v1']).mockTimer"): act('mockTimer')
        act('mockGo','speaking'); pg.wait_for_function("(document.getElementById('mockClock')||{}).textContent?.includes(':')")
        act('ipart','sp2'); assert pg.locator('h3', has_text='Part 3').count()==1, pg.inner_text('#app')[:400]
        for sel in pg.locator('form[data-form=irate] select').all(): sel.select_option('6')
        pg.check('input[name=er_pause]'); pg.locator('form[data-form=irate] .btn').click()
        st = pg.evaluate("JSON.parse(localStorage['englishka-v1'])")
        assert st['errlog'][-1]['part']=='sp2' and st['errlog'][-1]['tags']==['pause'], st['errlog']
        assert st['mock']['bands']['speaking'] and st['mock']['over']['speaking'] is False and 'clock' not in st['mock'], st['mock']
        pg.screenshot(path='/tmp/mockpart.png', full_page=True)
        act('nav','mock'); pg.screenshot(path='/tmp/mock.png', full_page=True)
        act('skill','speaking'); assert pg.locator('h3', has_text='repeating mistakes').count()==1
        # IELTS item types: matching headings and completion; a perfect run scores 100%
        sets = pg.evaluate("fetch('data/ielts_sets.json').then(r=>r.json())")
        x = next(y for y in sets if y['kind']=='R' and y['level']=='B1' and any(q.get('t')=='head' for q in y['questions']))
        home('res'); act('nav','ielts'); act('ilevel','B1'); act('itab','reading'); act('iset', x['id'])
        assert pg.locator('.plabel').count()==len(x['paras']); act('isetQuiz', x['id'])
        for q in x['questions']:
            if q.get('t')=='gap': pg.fill('input[name=v]', q['a'].upper()); pg.locator('form .btn').click()
            else:
                if q.get('t')=='head': assert pg.locator('details[open] .plabel').count()==len(x['paras'])
                act('pick', str((x['heads'] if q.get('t')=='head' else [o for o in [q['a']]+q['wrong']]).index(q['a'])) if q.get('t')=='head' else None) if q.get('t')=='head' else pg.locator('[data-action="pick"]').filter(has_text=q['a']).first.click()
            assert pg.locator('.feedback.good').count()==1, q; act('advance')
        assert '100%' in pg.inner_text('h1'), pg.inner_text('h1'); pg.screenshot(path='/tmp/iset.png'); act('iret')
        pg.set_viewport_size({'width':320,'height':700})
        for n in ('today','library','more','skills','teacher','share','core','tests','res','cards','writing','talk','challenges','awards'):
            home(n)
            ws = pg.evaluate("document.documentElement.scrollWidth"); assert ws<=320, (n, ws)
        # back after 5 days away: a short day with an opt-out to the full plan
        pg.evaluate("""(()=>{const s=JSON.parse(localStorage['englishka-v1']);const d=new Date();d.setDate(d.getDate()-5);
          const k=d.toISOString().slice(0,10);const t=new Date();const tk=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;
          for(const x of Object.keys(s.days)) if(x>k) delete s.days[x]; s.days[k]={done:{review:true},newWords:0};localStorage['englishka-v1']=JSON.stringify(s)})()""")
        pg.reload(); home('today'); assert pg.locator('[data-action="fullDay"]').count()==1, 'comeback day card'
        assert pg.evaluate("Object.values(JSON.parse(localStorage['englishka-v1']).days).some(d=>d.comeback)")
        act('fullDay'); assert pg.locator('[data-action="fullDay"]').count()==0
        pg.evaluate("(()=>{const s=JSON.parse(localStorage['englishka-v1']);s.lessons['A1-present']={score:90,passed:true};s.lessons['A2-pscont']={score:90,passed:true};localStorage['englishka-v1']=JSON.stringify(s)})()"); pg.reload()
        home('tests'); act('mixed'); n = 0
        while pg.locator('[data-action="pick"]').count(): act('pick','0'); act('advance'); n += 1
        assert n >= 12 and '%' in pg.inner_text('h1'), n
        lv = pg.evaluate("(()=>{const s=JSON.parse(localStorage['englishka-v1']);const o=[s.level,s.ui];s.level='B1';s.ui='ru';localStorage['englishka-v1']=JSON.stringify(s);return o})()"); pg.reload(); home('today')
        pg.evaluate("(()=>{const b=document.createElement('button');b.dataset.action='lesson';b.dataset.arg='B1-perfsimple';b.id='go1';document.getElementById('app').appendChild(b)})()"); pg.click('#go1')
        assert pg.locator('details.l1').count()==1 and 'Present Perfect' in pg.text_content('details.l1'), 'native-language rule at B1+'
        pg.evaluate("(l=>{const s=JSON.parse(localStorage['englishka-v1']);s.level=l[0];s.ui=l[1];localStorage['englishka-v1']=JSON.stringify(s)})", lv); pg.reload()
        home('awards'); assert pg.locator('.badgecard').count() >= 13
        home('tests'); act('para'); n = 0
        while pg.locator('[data-action="pick"]').count():
            act('pick','0'); n += 1
            if pg.locator('.feedback.bad').count(): assert pg.locator('.feedback .why').count()==1, 'paraphrase miss explains why'
            act('advance')
        assert n >= 10 and '%' in pg.inner_text('h1'), n
        home('res'); act('nav','ielts'); act('ilevel','B1'); act('itab','writing'); assert pg.locator('details.model').count()==0, 'no model before an attempt'
        pg.fill('textarea[name=text]', ' '.join(['Practice helps because it builds memory.']*40)); pg.locator('form[data-form=iwriting] .btn').click()
        assert pg.locator('details.model').count()==1, 'model answer after the attempt'
        home('today');         act('cue','dinner'); assert pg.evaluate("JSON.parse(localStorage['englishka-v1']).cue")=='dinner'
        # Irbis helper: first visit to the plan shows a tip, "Show me" lights the button, the cross hides it, Settings can switch tips off
        srv2 = subprocess.Popen([sys.executable, '-m', 'http.server', '8771', '-d', sys.argv[1]], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
        c2 = b.new_context(viewport={'width':360,'height':740}); c2.add_init_script("localStorage.setItem('englishka-intro','1')"); h = c2.new_page()
        h.on('pageerror', lambda e: errors.append(str(e)))
        ha = lambda a, arg=None: h.locator(f'[data-action="{a}"]' + (f'[data-arg="{arg}"]' if arg is not None else '')).first.click()
        h.goto('http://localhost:8771/'); ha('lang','ru'); ha('goalDone'); ha('zero')
        if h.locator('[data-action="diagDone"]').count(): ha('diagDone')
        # the first Plan screen runs the 6-step interface tour; it blocks the app until done
        ha('begin'); h.wait_for_selector('[data-testid="tour"]')
        for k in range(6): assert f'{k + 1} / 6' in h.inner_text('.tour-card'), h.inner_text('.tour-card'); h.click('[data-tour="next"]')
        h.wait_for_selector('[data-testid="tour"]', state='detached'); assert h.evaluate("localStorage['englishka-tour']") == '1'
        ha('nav','library'); ha('nav','today'); time.sleep(21); h.wait_for_selector('[data-testid="helper"]')
        h.click('[data-hp="show"]'); h.wait_for_selector('.hp-ring'); h.mouse.click(5, 300); h.wait_for_selector('.hp-ring', state='detached')
        ha('nav','library'); h.wait_for_selector('[data-testid="helper"]'); h.click('.hp-x'); h.wait_for_selector('[data-testid="helper"]', state='detached')
        ha('nav','today'); ha('nav','settings'); ha('tour'); h.wait_for_selector('[data-testid="tour"]'); h.click('[data-tour="skip"]'); h.wait_for_selector('[data-testid="tour"]', state='detached')
        ha('nav','settings'); ha('helperOff'); assert h.evaluate("JSON.parse(localStorage['englishka-helper']).off")
        # an unfinished essay survives a redraw (here: the network comes back)
        ha('nav','today'); ha('skill','writing'); h.fill('textarea[name=text]', 'My unfinished essay'); h.evaluate("window.dispatchEvent(new Event('online'))")
        assert h.input_value('textarea[name=text]') == 'My unfinished essay'
        ha('ilevel','C1'); assert h.locator('form[data-form=iwriting]').count()==1 and h.input_value('textarea[name=text]') == ''
        # after a full reset the new start is saved without restarting the app
        h.on('dialog', lambda d: d.accept()); ha('nav','today'); ha('nav','settings'); ha('reset'); h.wait_for_selector('.intro')
        h.evaluate("Intro.close()"); h.wait_for_selector('.intro', state='detached')
        ha('lang','ru'); ha('goalDone'); ha('zero'); ha('diagDone'); ha('begin'); assert h.evaluate("JSON.parse(localStorage['englishka-v1']).start"), 'progress is saved after a reset'
        c2.close(); srv2.terminate()
        b.close()
finally: srv.terminate()
print('errors:', errors); print('E2E OK' if not errors else 'E2E FAIL')
