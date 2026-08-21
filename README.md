# VIPACH for Business — stratégiai diagnózis form

Domain: `form.vipach.at`

Ez az űrlap a business.vipach.at kapcsolatfelvétel utáni stratégiai diagnosztikai kérdőíve. A korábbi kliensoldali jelszókapu megszűnt; a fő domain közvetlenül a kérdőívre visz.

## Fő javítások

- A design a VIPACH for Business navy blue / óarany arculatához igazítva.
- Külső Google Fonts hivatkozás eltávolítva.
- Noindex / nofollow / AI crawler tiltás megtartva.
- Art. 13 GDPR / DSGVO logika szerint bővített adatvédelmi tájékoztató.
- AVV / DPA / Google Workspace feldolgozási háttér feltüntetve.
- AI-eszközök használata emberi kontroll melletti elemzési segédeszközként megfogalmazva.
- Számlázási mezők adatminimalizálási okból nem kötelezők az auditindítási szakaszban.
- Google Apps Script endpoint beállítva és source check form.vipach.at domainre szigorítva.
- A böngészőben tárolt helyi űrlapmentés a fő belépési ponton legfeljebb 7 napig él; lejárt vagy sérült mentés automatikusan törlődik.

## Fontos élesítési ellenőrzés

A Google Apps Script deployment változatlan. A frontend hardening nem igényel Apps Script-módosítást vagy új Web App telepítést.

A `google-apps-script-Code.gs` fájlban jelenleg `STRICT_SOURCE_CHECK: true`, ezért az éles formot `https://form.vipach.at` alatt kell tesztelni.
