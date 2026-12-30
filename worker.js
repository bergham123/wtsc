import { HTML_PAGE } from './src/html.js';

import {
  handleLoad, handleSave, handleUploadImage, handleGetLogs, handleGetLogContent,
  handleGetStats, handleLoadSchedule, handleSaveSchedule, handleListImages,
  handleDeleteImage, handleLoadImagesList, handleSaveImagesList,
  handleRunQRWorkflow, handleStopQRWorkflow,
  handleGetStatus, handleSetStatus, handleGetQR, handleSetQR,
  handleAddLog, handleGetLogs as handleGetSessionLogs, handleAddMessage, handleGetMessages,
  handleSendRun, handleSendStop, handleSendStatus,
  handleReplyRun, handleReplyStop, handleReplyStatus,
  handleGetMylist, handleSaveMylist,
  handleState, handleSendNow, handleAI, runDueTasks
} from './src/handlers.js';

import { jsonResponse } from './src/helpers.js';

import {
  handleAuthStatus, handleAuthCheck, handleAuthLogin,
  handleResetRequest, handleResetVerify
} from './src/auth.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const method = request.method;

    if (url.pathname.startsWith("/api/") && !url.pathname.startsWith("/api/auth/")) {
      const botKey = url.pathname.startsWith("/api/live/") && env.API_SECRET && request.headers.get("X-API-Key") === env.API_SECRET;
      const token = (request.headers.get("Authorization") || "").replace("Bearer ", "");
      if (!botKey && !(token && await env.SESSION_KV.get("sess_" + token))) return jsonResponse({ ok: false, error: "Unauthorized" }, 401);
    }

    if (url.pathname === "/api/state") return handleState(request, env);
    if (url.pathname === "/api/send-now" && method === "POST") return handleSendNow(request, env);
    if (url.pathname === "/api/ai" && method === "POST") return handleAI(request, env);

    if (url.pathname === "/" && method === "GET") {
      return new Response(HTML_PAGE, { headers: { "Content-Type": "text/html; charset=utf-8" } });
    }

    if (url.pathname === "/api/load" && method === "GET") return handleLoad(request, env);
    if (url.pathname === "/api/save" && method === "POST") return handleSave(request, env);

    if (url.pathname === "/api/upload-image" && method === "POST") return handleUploadImage(request, env);
    if (url.pathname === "/api/images" && method === "GET") return handleListImages(request, env);
    if (url.pathname === "/api/delete-image" && method === "POST") return handleDeleteImage(request, env);
    if (url.pathname === "/api/images-list" && method === "GET") return handleLoadImagesList(request, env);
    if (url.pathname === "/api/images-list" && method === "POST") return handleSaveImagesList(request, env);

    // قائمة الأرقام التفصيلية
    if (url.pathname === "/api/mylist" && method === "GET") return handleGetMylist(request, env);
    if (url.pathname === "/api/mylist" && method === "POST") return handleSaveMylist(request, env);

    if (url.pathname === "/api/send/run" && method === "POST") return handleSendRun(request, env);
    if (url.pathname === "/api/send/stop" && method === "POST") return handleSendStop(request, env);
    if (url.pathname === "/api/send/status" && method === "GET") return handleSendStatus(request, env);

    if (url.pathname === "/api/reply/run" && method === "POST") return handleReplyRun(request, env);
    if (url.pathname === "/api/reply/stop" && method === "POST") return handleReplyStop(request, env);
    if (url.pathname === "/api/reply/status" && method === "GET") return handleReplyStatus(request, env);

    if (url.pathname === "/api/qr/run" && method === "POST") return handleRunQRWorkflow(request, env);
    if (url.pathname === "/api/qr/stop" && method === "POST") return handleStopQRWorkflow(request, env);

    if (url.pathname === "/api/logs" && method === "GET") return handleGetLogs(request, env);
    if (url.pathname === "/api/log-content" && method === "GET") return handleGetLogContent(request, env);

    if (url.pathname === "/api/schedule" && method === "GET") return handleLoadSchedule(request, env);
    if (url.pathname === "/api/schedule" && method === "POST") return handleSaveSchedule(request, env);

    if (url.pathname === "/api/stats" && method === "GET") return handleGetStats(request, env);

    if (url.pathname === "/api/session/status" && method === "GET") return handleGetStatus(request, env);
    if (url.pathname === "/api/session/status" && method === "POST") return handleSetStatus(request, env);
    if (url.pathname === "/api/session/qr" && method === "GET") return handleGetQR(request, env);
    if (url.pathname === "/api/session/qr" && method === "POST") return handleSetQR(request, env);

    if (url.pathname === "/api/live/status" && method === "POST") return handleSetStatus(request, env);
    if (url.pathname === "/api/live/status" && method === "GET") return handleGetStatus(request, env);
    if (url.pathname === "/api/live/qr" && method === "POST") return handleSetQR(request, env);
    if (url.pathname === "/api/live/message" && method === "POST") return handleAddMessage(request, env);
    if (url.pathname === "/api/live/logs" && method === "GET") return handleGetSessionLogs(request, env);
    if (url.pathname === "/api/live/log" && method === "POST") return handleAddLog(request, env);
    if (url.pathname === "/api/live/messages" && method === "GET") return handleGetMessages(request, env);
    // Auth API
    if (url.pathname === "/api/auth/status" && method === "GET")
      return handleAuthStatus(request, env);
    if (url.pathname === "/api/auth/check" && method === "GET")
      return handleAuthCheck(request, env);
    if (url.pathname === "/api/auth/login" && method === "POST")
      return handleAuthLogin(request, env);
    if (url.pathname === "/api/auth/reset-request" && method === "POST")
      return handleResetRequest(request, env);
    if (url.pathname === "/api/auth/reset-verify" && method === "POST")
      return handleResetVerify(request, env);

   
    return new Response("Not found", { status: 404 });
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(runDueTasks(env));
  }
};
