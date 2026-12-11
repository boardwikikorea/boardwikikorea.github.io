(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[9877],{31021:(e,a,t)=>{"use strict";async function o(e,a=8e3){let t;try{return await Promise.race([Promise.resolve(e),new Promise((e,o)=>{t=setTimeout(()=>o(Error("timeout")),a)})])}finally{t&&clearTimeout(t)}}t.d(a,{w:()=>o})},65556:(e,a,t)=>{"use strict";t.d(a,{Q:()=>l});var o=t(53260),n=t(29548),r=t(47872),s=t(68919);let i={ko:"KO",en:"EN",ja:"JA","zh-CN":"CN","zh-TW":"TW",es:"ES",fr:"FR",ru:"RU"};function l({compact:e=!1,navigation:a=!1,className:t=""}){let{locale:c,setLocale:d,t:u}=(0,s.Y)(),[p,h]=(0,r.useState)(!1),m=n.mG[c],g=`Language: ${m}`;function f(){h(!1)}return(0,r.useEffect)(()=>{if(!p)return;let e=document.body.style.overflow;function a(e){"Escape"===e.key&&f()}return document.body.style.overflow="hidden",window.addEventListener("keydown",a),()=>{document.body.style.overflow=e,window.removeEventListener("keydown",a)}},[p]),(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)("button",{"aria-haspopup":"dialog","aria-expanded":p,"aria-label":g,className:`locale-switcher${e?" locale-switcher--compact":""}${a?" locale-switcher--navigation user-bottom-nav__item":""}${t?` ${t}`:""}`,onClick:()=>h(!0),title:g,type:"button",children:[(0,o.jsxs)("svg",{"aria-hidden":"true",className:"locale-switcher__icon",viewBox:"0 0 24 24",children:[(0,o.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,o.jsx)("path",{d:"M3 12h18M12 3c2.7 2.5 4 5.5 4 9s-1.3 6.5-4 9c-2.7-2.5-4-5.5-4-9s1.3-6.5 4-9Z"})]}),a?(0,o.jsx)(o.Fragment,{children:(0,o.jsxs)("span",{className:"locale-switcher__nav-label","aria-hidden":"true",children:["LANG : ",i[c]]})}):e?(0,o.jsx)("span",{className:"locale-switcher__code","aria-hidden":"true",children:i[c]}):(0,o.jsxs)("span",{className:"locale-switcher__copy",children:[(0,o.jsx)("strong",{children:"Choose your language"}),(0,o.jsxs)("small",{children:[m," \xb7 Language"]})]})]}),p?(0,o.jsx)("div",{className:"locale-dialog",onMouseDown:e=>{e.target===e.currentTarget&&f()},role:"presentation",children:(0,o.jsxs)("section",{"aria-labelledby":"locale-dialog-title","aria-modal":"true",className:"locale-dialog__panel",role:"dialog",children:[(0,o.jsxs)("header",{children:[(0,o.jsxs)("div",{children:[(0,o.jsx)("p",{children:"GLOBAL LANGUAGE"}),(0,o.jsx)("h2",{id:"locale-dialog-title",children:"Choose your language"}),(0,o.jsx)("span",{children:"Language \xb7 언어 \xb7 言語"})]}),(0,o.jsx)("button",{"aria-label":u("nav.close"),onClick:f,type:"button",children:(0,o.jsx)("span",{"aria-hidden":"true",children:"\xd7"})})]}),(0,o.jsx)("div",{className:"locale-dialog__options",children:n.O4.map(e=>(0,o.jsxs)("button",{"aria-pressed":c===e,lang:e,onClick:()=>{d(e),f()},type:"button",children:[(0,o.jsx)("span",{children:n.mG[e]}),(0,o.jsx)("small",{children:i[e]})]},e))})]})}):null]})}},68919:(e,a,t)=>{"use strict";t.d(a,{Y:()=>c});var o=t(18612),n=t(55028),r=t(47872),s=t(29548);let i="boardwiki.locale",l=new Set;function c(){let e=(0,n.usePathname)(),a=(0,n.useRouter)(),[t,c]=(0,r.useState)("ko"),[d,u]=(0,r.useState)(null);(0,r.useEffect)(()=>{let a=!0,t=!0,n=o=>{a&&(t=!1,c(o),u(e))},r=e=>{if(e.key!==i||!e.newValue)return;let a=(0,s.rv)(e.newValue);document.documentElement.lang=a,n(a)};l.add(n),window.addEventListener("storage",r);let d=window.localStorage.getItem(i),p=(0,o.oOK)(e)?.locale;return p&&window.localStorage.setItem(i,p),queueMicrotask(()=>{if(!a||!t)return;let o=(0,s.rv)(p??d??window.navigator.language);document.documentElement.lang=o,document.documentElement.dataset.locale=o,c(o),u(e)}),()=>{a=!1,l.delete(n),window.removeEventListener("storage",r)}},[e]);let p=(0,r.useCallback)(t=>{if(window.localStorage.setItem(i,t),document.documentElement.lang=t,document.documentElement.dataset.locale=t,l.forEach(e=>e(t)),(0,o.oOK)(e)){let n=o.goW.find(e=>e.locale===t),r=n?.slug?`/${n.slug}/`:"/";r!==e&&a.push(r)}},[e,a]),h=(0,r.useCallback)(e=>(0,s.Tl)(t,e),[t]);return{locale:t,localeReady:d===e,setLocale:p,t:h}}},77399:(e,a,t)=>{Promise.resolve().then(t.bind(t,80281))},80281:(e,a,t)=>{"use strict";t.r(a),t.d(a,{default:()=>g});var o=t(53260),n=t(32384),r=t(36451),s=t.n(r),i=t(47872),l=t(65556),c=t(27609),d=t(68919),u=t(31021);let p={eyebrow:"OBOTA POLICY",title:"개인정보 처리방침",description:"OBOTA 및 BoardWiki 서비스에서 개인정보를 수집하고 이용하는 기준과 계정 삭제 방법을 안내합니다.",home:"홈으로 돌아가기"},h={eyebrow:"OBOTA POLICY",title:"Privacy Policy",description:"Learn how OBOTA and BoardWiki collect and use personal data and how to delete your account.",home:"Back to home"},m={ko:{membership:`시행일: 2026년 9월 1일

BoardWiki Korea는 OBOTA 및 BoardWiki 서비스 제공을 위해 다음 개인정보를 처리합니다.

1. 처리하는 정보
• 계정 정보: 소셜 로그인 식별자, 이메일 주소
• 프로필 정보: 이름, 닉네임, 국가, 생년월일 및 사용자가 선택해 입력한 프로필 정보
• 서비스 이용 정보: 게시물, 댓글, 신고, 크루\xb7모임\xb7이벤트 신청 및 참석 기록
• 기기 및 권한 정보: 푸시 토큰, 앱 버전, 오류\xb7이용 기록, 사용자가 허용한 위치 정보

2. 이용 목적
회원 식별과 로그인, 프로필 및 커뮤니티 기능 제공, 크루\xb7모임\xb7이벤트 운영, 알림 발송, 고객 문의 처리, 서비스 안전성\xb7품질 개선을 위해 이용합니다.

3. 위치 정보
지도 탐색에는 사용자가 허용한 현재 위치를 사용합니다. 백그라운드 위치는 사용자가 LIVE 기능을 직접 켜고 별도 안내에 동의한 경우에만 사용하며, LIVE 상태 표시와 안전한 활동 기록 제공에 한정합니다.

4. 보유 기간
개인정보는 회원 탈퇴 및 계정 삭제가 완료될 때까지 보유합니다. 관계 법령에 보존 의무가 있는 정보는 해당 기간 동안 분리 보관한 뒤 삭제합니다. 서비스 운영 기록은 목적 달성 후 지체 없이 삭제하거나 식별할 수 없도록 처리합니다.

5. 처리 위탁 및 국외 처리
서비스 운영을 위해 Supabase(인증\xb7데이터베이스\xb7파일), Google Firebase(푸시\xb7오류 및 이용 분석), Expo(앱 업데이트\xb7푸시 전송), Apple\xb7Google\xb7Kakao(소셜 로그인)를 이용할 수 있습니다. 각 제공자는 서비스 제공에 필요한 범위에서 정보를 처리합니다. 개인정보를 판매하지 않습니다.

6. 이용자의 권리
앱의 마이 페이지에서 프로필과 권한을 확인\xb7변경할 수 있으며, 계정 삭제를 요청할 수 있습니다. 문의와 권리 행사는 앱의 상담하기 또는 Instagram @board.wiki를 이용해 주세요.

7. 보호 조치
접근 권한 제한, 전송 구간 암호화, 데이터베이스 접근 정책, 운영 기록 점검 등 합리적인 기술적\xb7관리적 보호 조치를 적용합니다.

정책이 변경되면 서비스 내 공지 또는 이 페이지를 통해 시행 전에 안내합니다.`,account_deletion:`앱에서 마이 → 계정 → 회원 탈퇴를 선택하면 삭제를 요청할 수 있습니다. 웹에서는 계정 삭제 안내 페이지를 이용할 수 있습니다.

삭제가 완료되면 계정과 직접 연결된 프로필 및 인증 정보는 복구할 수 없습니다. 법적 보존 의무가 있는 정보와 다른 이용자의 권리 보호에 필요한 기록은 정해진 기간 동안 분리 보관될 수 있습니다.`},en:{membership:`Effective date: September 1, 2026

BoardWiki Korea processes personal data to provide OBOTA and BoardWiki.

1. Data we process
• Account data: social sign-in identifier and email address
• Profile data: name, nickname, country, birth date, and optional profile details
• Service data: posts, comments, reports, crew and event applications, and attendance records
• Device and permission data: push token, app version, diagnostics, usage records, and location when permitted

2. Purposes
We use this data for authentication, profiles and community features, crew and event operations, notifications, support, safety, and service improvement.

3. Location
Current location is used for map discovery only with permission. Background location is used only after the user turns on LIVE and accepts the separate disclosure, and only to provide LIVE status and activity records.

4. Retention
Personal data is retained until account deletion, unless a longer period is required by law. Operational records are deleted or de-identified when no longer needed.

5. Service providers and international processing
We may use Supabase for authentication, database, and files; Google Firebase for notifications, diagnostics, and analytics; Expo for app updates and notifications; and Apple, Google, and Kakao for social sign-in. They process data only as needed to provide these services. We do not sell personal data.

6. Your choices and rights
You can review or update profile and permission settings and request account deletion in the app. Contact us through in-app Support or Instagram @board.wiki.

7. Security
We use reasonable safeguards including access controls, encrypted transmission, database access policies, and operational monitoring.

Material changes will be announced in the service or on this page before they take effect.`,account_deletion:`In the app, go to My → Account → Delete account. You can also use the account deletion information page on the web.

After deletion, profile and authentication data directly linked to the account cannot be recovered. Records required by law or necessary to protect other users may be retained separately for the required period.`}};function g(){let{locale:e,t:a}=(0,d.Y)(),t="ko"===e?p:h,[r,g]=(0,i.useState)([]),[f,y]=(0,i.useState)(!0),[x,b]=(0,i.useState)(""),w=(0,i.useMemo)(()=>r.filter(n.zAx),[r]);return(0,i.useEffect)(()=>{let t=!0;return queueMicrotask(()=>{t&&(y(!0),b(""))}),(0,u.w)((0,n.t$9)(c.N,e),8e3).then(e=>{t&&g(e)}).catch(()=>{t&&b(a("terms.loadError"))}).finally(()=>{t&&y(!1)}),()=>{t=!1}},[e,a]),(0,o.jsx)("main",{className:"terms-screen policy-screen",children:(0,o.jsxs)("section",{className:"terms-card policy-card",children:[(0,o.jsxs)("header",{className:"terms-header policy-header",children:[(0,o.jsxs)("div",{className:"terms-header__utility",children:[(0,o.jsx)("p",{className:"eyebrow",children:t.eyebrow}),(0,o.jsx)(l.Q,{compact:!0})]}),(0,o.jsx)("h1",{children:t.title}),(0,o.jsx)("p",{children:t.description})]}),(0,o.jsxs)("div",{className:"terms-scroll policy-content",children:[f?(0,o.jsx)("p",{children:a("terms.contentLoading")}):null,x?(0,o.jsx)("p",{role:"alert",className:"terms-error",children:x}):null,f||x||0!==w.length?null:(0,o.jsx)("p",{children:a("terms.contentEmpty")}),w.map(a=>(0,o.jsxs)("article",{className:"policy-document",children:[(0,o.jsx)("h2",{children:a.title}),(0,o.jsxs)("p",{className:"policy-version",children:["Version ",a.version]}),(0,o.jsx)("div",{className:"terms-body",children:function(e,a){if(e.content.trim())return e.content;let t=a?m.ko:m.en;return"account_deletion"===e.type?t.account_deletion:t.membership}(a,"ko"===e)})]},a.id))]}),(0,o.jsx)("footer",{className:"terms-footer policy-footer",children:(0,o.jsx)(s(),{href:"/",children:t.home})})]})})}}},e=>{e.O(0,[9795,4309,3632,4427,4111,4935,7739,6451,5460,7609,9135,2690,7358],()=>e(e.s=77399)),_N_E=e.O()}]);