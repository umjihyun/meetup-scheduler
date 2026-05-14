// ===================================================
// Firebase 설정 — 아래 값을 본인 Firebase 프로젝트 설정으로 교체하세요
// 1. https://console.firebase.google.com → 프로젝트 생성
// 2. 프로젝트 설정 → 일반 → 앱 추가 → 웹 앱
// 3. SDK 구성 값을 복사해서 아래에 붙여넣으세요
// ===================================================
const firebaseConfig = {
  apiKey: "AIzaSyAIfwHLUxpSZW7JEDl3BYd_8Kcl0tFk-4g",
  authDomain: "gakin-bookclub.firebaseapp.com",
  projectId: "gakin-bookclub",
  storageBucket: "gakin-bookclub.firebasestorage.app",
  messagingSenderId: "766413559413",
  appId: "1:766413559413:web:03cf854515e59cc1e64a3c"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// ===================================================
// Firestore 보안 규칙 — Firebase Console에서 설정하세요
// (Firestore → 규칙 탭에 붙여넣기)
// ===================================================
/*
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /events/{eventId} {
      allow read: if true;
      allow create: if request.resource.data.title is string
                    && request.resource.data.title.size() > 0;
      allow update, delete: if false;

      match /responses/{responseId} {
        allow read: if true;
        allow create: if request.resource.data.name is string
                      && request.resource.data.name.size() > 0
                      && request.resource.data.slots is list;
        allow update, delete: if false;
      }
    }
  }
}
*/
