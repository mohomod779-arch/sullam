# Sullam · سُلّم

**One idea in, one finished short film out: 3D picture, words, sound effects and music, all made in code.**
A free skill for Claude Code. Arabic and English.

[العربية بالأسفل](#بالعربي)

<p align="center">
<a href="https://raw.githubusercontent.com/mohomod779-arch/sullam/media/sullam_flower_shop.mp4"><img src="https://raw.githubusercontent.com/mohomod779-arch/sullam/media/flower_demo.gif" width="300" alt="A 15 second flower shop ad made with Sullam"></a>
<br><sub>Made with Sullam: a 15 second flower shop ad. This preview is small and silent. <a href="https://raw.githubusercontent.com/mohomod779-arch/sullam/media/sullam_flower_shop.mp4">Full film with sound (7.7 MB)</a></sub>
</p>

## What it makes

| Format | Example request |
|---|---|
| **Story**: one moving camera, no cuts, a character who acts with posture and light | "A lighthouse keeper loses his lantern in a storm" |
| **Scenes**: a bold shop ad, a new colour and cut every few seconds | "A 15 second ad for my flower shop" |
| **Motion**: one shape becomes everything: words, app, logo | "A 20 second motion film for my coffee shop" |
| **Upgrade ladder**: a scene that starts as grey boxes and improves one step at a time | "Make a 20 second upgrade ladder about a car in the desert" |
| **Product film** | "Make a 25 second ad for my insulated cup" |
| **Explainer** | "Explain compound interest as a physical thing" |

The result is an MP4, vertical 1080x1920 unless you ask for another size.

It also:

- **studies a video you like** (cuts, pace, colours, tempo) and makes a new one with that feeling in your brand
- **uses your brand**: colours, font, logo
- **builds the picture on your voice**: record the script, or use the computer's free voice
- **has 93 sound effects and 11 ambiences** made by code, and every repeat can be a new take
- **works your way**: you approve one idea, or you approve every stage

New here? Open [`guide/index.html`](guide/index.html): a request maker and 12 ready requests, in Arabic and English.

## Install

In Claude Code:

```
/plugin marketplace add mohomod779-arch/sullam
/plugin install sullam@sullam
```

Or copy the folder `skills/sullam` into `~/.claude/skills/`. Codex, Antigravity and other agents: open this project folder in them, they start from `AGENTS.md` (not tested there yet).

You need Node.js 20 or newer, and Chrome, Edge or Chromium. On first use Claude downloads the other packages (about 120 MB, once).

## Use

Ask in your own words. Claude offers three ideas, builds the one you choose, looks at its own frames, fixes what is weak, then renders. To change something, say what and when: "the car is too small at second 12".

## Good to know

- **Cost:** there is no fee per video and no image or video generation service. It uses your normal Claude usage.
- **Speed:** a graphics card is strongly recommended. On a 2013 laptop card (Quadro K1100M) our 15 to 27 second films rendered at full size in about 1 to 3 minutes. Without one, expect a small draft rather than a full-size film.
- **People and animals:** the built-in person is a storybook figure without a drawn face. Realistic people and animals need a ready 3D model with a free licence.
- **Sound:** effects and music are generated and measured, but Claude cannot hear them. Listen before you publish. For release, a licensed song usually sounds better than the built-in music.
- **Early version (0.3.0):** tested on Linux and Windows, not on a Mac yet. Known weak spots: wheels can sink into uneven ground, and the upgrade-ladder starter is simpler than the newer ones. Updates will follow.
- **Numbers:** the figures in the product starter are samples and are labelled as such on screen. Replace them with your own real ones.

## Licence

MIT. Third-party parts and the projects we learned from are listed in [CREDITS.md](CREDITS.md).

---

<div dir="rtl">

## بالعربي

**تكتب فكرة، يطلعلك فيديو قصير كامل: صورة ثري دي وكلام ومؤثرات وموسيقى، كلها معمولة بالكود.**
سكل مجاني لـ Claude Code.

الفيديو الي فوگ إعلان محل ورد، 15 ثانية، معمول بسُلّم. [شوفه كامل بالصوت](https://raw.githubusercontent.com/mohomod779-arch/sullam/media/sullam_flower_shop.mp4).

### شنو يسوي

| النوع | مثال للطلب |
|---|---|
| **قصة**: كاميرا وحدة بلا قطع، وشخصية تمثّل بوقفتها والضوا | «حارس فنار ينطفي فانوسه بالعاصفة» |
| **إعلان مشاهد**: لون وانتقال جديد كل كم ثانية | «إعلان 15 ثانية لمحل الورد مالتي» |
| **موشن**: شكل واحد يصير كلشي: كلام وتطبيق وشعار | «موشن 20 ثانية لمحل القهوة مالتي» |
| **سلّم ترقية**: مشهد يبدي مكعبات ويتحسن خطوة خطوة | «سويلي سلّم ترقية 20 ثانية عن سيارة بالصحراء» |
| **إعلان منتج** | «سويلي إعلان 25 ثانية للكوب الحراري مالتي» |
| **شرح فكرة** | «اشرح الفائدة المركبة كشي ينشاف وينلمس» |

الناتج ملف MP4 عمودي 1080x1920، إلا إذا طلبت قياس ثاني.

وفوقها:

- **يحلل فيديو يعجبك** (القطع، الإيقاع، الألوان، السرعة) ويسوي واحد جديد بنفس الإحساس وبهويتك
- **يستعمل هويتك:** ألوانك وخطك وشعارك
- **يبني الصورة على صوتك:** سجّل النص، أو استعمل صوت جهازك المجاني
- **بيه 93 مؤثر صوتي و11 جو** معمولة بالكود، وتگدر تطلب نسخة جديدة من نفس الصوت
- **يشتغل بطريقتك:** توافق على الفكرة بس، أو على كل مرحلة

أول مرة؟ افتح [`guide/index.html`](guide/index.html): صانع طلب و12 طلب جاهز، عربي وإنكليزي.

### التنصيب

اكتب داخل Claude Code:

</div>

```
/plugin marketplace add mohomod779-arch/sullam
/plugin install sullam@sullam
```

<div dir="rtl">

أو انسخ مجلد `skills/sullam` إلى `~/.claude/skills/`.

تحتاج Node.js إصدار 20 أو أحدث، ومتصفح Chrome أو Edge أو Chromium. أول مرة ينزّل كلود باقي الحزم (حوالي 120 ميغا، مرة وحدة).

### الاستعمال

اطلب بكلامك العادي. كلود يعرض عليك 3 أفكار، يبني الي تختارها، يشوف صوره بنفسه ويصلّح الضعيف، وبعدها يطلّع الفيديو. تريد تعديل؟ گول شنو وبأي ثانية: «السيارة صغيرة بالثانية 12».

### لازم تعرف

- **الكلفة:** ماكو أجور لكل فيديو ولا خدمة توليد صور أو فيديو. يستهلك من اشتراكك العادي بكلود.
- **السرعة:** كرت الشاشة مهم. بدونه توقّع مسودة صغيرة، مو فيديو بالحجم الكامل.
- **الناس والحيوانات:** الشخصية الموجودة بيه مثل رسوم القصص، بلا ملامح وجه. الناس الواقعيين والحيوانات يحتاجون موديل ثري دي جاهز برخصة مجانية.
- **الصوت:** المؤثرات والموسيقى تتولّد وتنقاس، بس كلود ما يسمع. اسمعها إنت قبل النشر، وأغنية مرخّصة غالباً أحلى من الموسيقى المدمجة.
- **نسخة أولى (0.3.0):** مجرّبة على لينكس وويندوز، وبعدها ما مجرّبة على ماك. نقاط ضعف نعرفها: العجلات ممكن تغطس بالأرض المتموجة، وقالب سلّم الترقية أبسط من القوالب الجديدة. التحديثات جاية.
- **الأرقام:** أرقام قالب المنتج تجريبية ومكتوب عليها هيچ بالشاشة. بدّلها بأرقامك الحقيقية.

### الرخصة

MIT. الحزم الخارجية والمشاريع الي تعلّمنا منها مذكورة بملف [CREDITS.md](CREDITS.md).

</div>
