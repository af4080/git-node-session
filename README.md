# git-node-session

פרויקט חנות (Full‑stack) המדגים ארכיטקטורת Node/Express + React עם ניהול קטלוג, סל קניות ושירותי משתמשים בסיסיים. הפרויקט בנוי כסימולציה/מיני‑חנות להדגמות ולימוד אך מכיל מרכיבים שניתן להרחיב למערכת ממשית.

> README זה מותאם למבנה הקבצים בפרויקט (תיקיות `server/` ו־`client/`) — עדכן ערכים ספציפיים לפי שינויים בקוד.

## תמצית
- Backend: Node.js, Express, MongoDB (Mongoose)
- Frontend: React (Create React App)
- מהות: API לניהול מוצרים, סל קניות ורישום/כניסה של משתמשים + ממשק משתמש React לצפייה וניהול.

## תכונות עיקריות
- CRUD עבור מוצרים (שם, תיאור, קטגוריה, מחיר, תמונה)
- סל קניות (שמירת פריטים, עדכון כמויות)
- Authentication בסיסי (JWT)
- נקודות קצה RESTful ל־frontend
- דאטה לדמו בקובץ `Products Final.json` (נמצא בריפו)

## מבנה פרויקט (רלוונטי)
- /server
  - server.js — כניסת השרת והקונפיגורציה
  - package.json — סקריפטים ותלויות backend
  - /routes — הגדרות נתיבים (productRoute, authRoutes, shoppingRoute)
  - /controller — לוגיקת בקשות (productController וכו')
  - /models — מודלי Mongoose (Product, ShoppingCart, User וכו')
  - /config — חיבור DB, CORS וכו'
- /client
  - יישום React (src/, package.json)
- Products Final.json — קובץ עם קטלוג לדמו

## דרישות מוקדמות
- Node.js 16+ (או גרסה מתאימה לפרוייקט)
- npm או yarn
- MongoDB (או MongoDB Atlas)
- Git

## הוראות התקנה והרצה (מקומית)

1. שכפול הריפוזיטורי:
   git clone https://github.com/af4080/git-node-session.git
   cd git-node-session

2. Backend — התקנה והרצה:
   cd server
   npm install

   הסביבה:
   - העתק `.env.example` ל־`.env` והגדר:
     - MONGO_URI — מחרוזת חיבור ל‑MongoDB
     - PORT — (אופציונלי, ברירת מחדל 1111)
     - JWT_SECRET — סוד ל‑JWT

   הרצה:
   - בפיתוח: npm run dev  (נדרש nodemon)
   - להפקה/הרצה: npm start

3. Frontend — התקנה והרצה:
   cd ../client
   npm install
   npm start
   הדפדפן יפתח ב־http://localhost:3000 (ברירת מחדל CRA) — יש לכוון את ה־API לכתובת השרת (CORS/BASE_URL) בהתאם.

4. טעינת דאטה לדמו (אפשרי):
   - קובץ `Products Final.json` מספק קטלוג לדמו.
   - ניתן להשתמש בסקריפט seed (אם קיים) או לייבא עם mongoimport:
     mongoimport --uri "<MONGO_URI>" --collection products --file "Products Final.json" --jsonArray

## נקודות קצה עיקריות (דוגמאות)
- GET /api/product — רשימת מוצרים
- GET /api/product/:id — פרטי מוצר
- POST /api/product — יצירת מוצר (דורש JWT)
- PUT /api/product — עדכון מוצר (דורש JWT)
- DELETE /api/product/:id — מחיקת מוצר (דורש JWT)
- /api/auth — נקודות קצה לרישום/כניסה
- /api/shoppingcart — פעולות סל קניות

> שים לב: הנתיבים מבוססים על הקוד ב־server (server.js ו־routes).

## דגשים טכניים ו"הערות למפתחים"
- package.json של השרת מגדיר "main": "index.js" אך הסקריפט start מריץ `server.js` — יש לוודא עקביות (או לשנות main או לשים index.js/שינוי start).
- במודל ShoppingCart: היצוא משתמש בשם מודל "SoppingCart" (טיפוגרפי) — להחליף ל־"ShoppingCart" כדי למנוע שגיאות ריצה/רפרנסים.
- יש לוודא טיפול בשגיאות (try/catch) וב־input validation בנקודות קצה רגישות.
- יש קובץ סטטי public שנחשף מ־server (`app.use(express.static("public"))`) — ודא שאין נתונים רגישים בתיקיה זו.
- יש להוסיף בדיקות יחידה וסקריפט לעבודה עם CI במידת הצורך.

## בדיקות
- אם יש בדיקות: להריץ `npm test` בתיקיית המתאימה.
- אפשר להוסיף בדיקות ל־controllers ולמודלים באמצעות Jest / Supertest.

## טיפים לפריסה (Production)
- השתמש ב־ENV variables ולא בקבצי קוד לשמירת סודות.
- חבר ל־MongoDB Atlas או DB מאובטח אחר.
- הפעל reverse proxy (nginx) ו־process manager (pm2) עבור השרת.
- הפעל logging ו־monitoring.

