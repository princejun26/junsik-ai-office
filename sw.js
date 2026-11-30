/* 준식 님 AI 비서실 — 최소 서비스 워커
   목적: 안드로이드 크롬/삼성 인터넷이 이 페이지를 PWA로 설치할 수 있는 조건
        (매니페스트 + 서비스 워커 + fetch 핸들러)을 충족시키는 것.
   원칙: 캐시를 쓰지 않습니다. data.json·index.html이 오래된 캐시에 갇히지 않도록
        모든 요청을 항상 네트워크로 그대로 통과시킵니다. */

self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

/* 기본 통과(network pass-through):
   respondWith()를 호출하지 않으므로 브라우저가 평소처럼 네트워크에서 받아옵니다. */
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  // 아무것도 가로채지 않음 — 항상 최신 파일.
});
