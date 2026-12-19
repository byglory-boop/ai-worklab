(function () {
  "use strict";

  var DEFAULT_CONFIG = {
    siteName: "AI 바로알기",
    studioName: "AI업무자동화 스튜디오",
    siteUrl: "https://byglory-boop.github.io/ai-worklab/",
    youtubeChannelUrl: "https://www.youtube.com/@ai_worklab_kor",
    youtubeHandle: "@ai_worklab_kor",
    youtubeChannelLabel: "AI 바로알기 유튜브",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdFQb93hG2qYH8i5cI5lRvE2YQrprdrWQFp_EqNsLTZpQukUQ/viewform",
    educationFormUrl: "",
    projectFormUrl: "",
    formPrefill: {
      type: "",
      persona: "",
      goal: "",
      track: "",
      savedHours: ""
    }
  };

  var DEFAULT_EPISODES = [
    {
      id: "ep01",
      ep: "01",
      category: "규칙 파일(.md)",
      tag: "스타터 필수",
      title: "AI가 매번 다른 답을 내지 않게 만드는 기본 규칙 파일(.md)",
      summary: "말투, 금지사항, 출력 형식, 확인 절차를 한 장에 담아 복사해 바로 쓰는 비개발자용 표준 템플릿입니다.",
      templatePath: "templates/ai-rules-office.md",
      templateFile: "ai-rules-office.md",
      videoUrl: "",
      demoUrl: "",
      track: "md"
    },
    {
      id: "ep02",
      ep: "02",
      category: "업무 자동화",
      tag: "사무·보고",
      title: "흩어진 주간 업무 메모를 한 장 보고서로 묶는 규칙",
      summary: "메모·카톡·메일 조각을 붙여넣으면 완료/진행/이슈/다음 주 계획으로 일정하게 정리합니다.",
      templatePath: "templates/weekly-report-auto.md",
      templateFile: "weekly-report-auto.md",
      videoUrl: "",
      demoUrl: "",
      track: "auto"
    },
    {
      id: "ep03",
      ep: "03",
      category: "라이브 데모",
      tag: "직접 체험",
      title: "알림장 문자 → 가족 캘린더 일정·준비물 정리",
      summary: "긴 문자를 붙여넣어 일정과 준비물을 구조화하는 템플릿과 실제 동작하는 모바일 데모입니다.",
      templatePath: "templates/notice-to-calendar.md",
      templateFile: "notice-to-calendar.md",
      videoUrl: "",
      demoUrl: "demo/",
      track: "app"
    },
    {
      id: "ep04",
      ep: "04",
      category: "웹·앱 제작",
      tag: "1인 사업·기획",
      title: "내 업무용 1페이지 웹·앱, 화면 3개만 추리는 브리프",
      summary: "개발을 몰라도 AI에게 정확히 지시해 소개·문의·예약 화면을 빠르게 완성하기 위한 기획 문서입니다.",
      templatePath: "templates/mini-web-brief.md",
      templateFile: "mini-web-brief.md",
      videoUrl: "",
      demoUrl: "",
      track: "app"
    }
  ];

  var PERSONA_LABELS = {
    office: "비개발자·사무직",
    ceo: "1인 사업·대표",
    maker: "업무 자동화 담당"
  };

  var GOAL_LABELS = {
    auto: "반복 업무 자동화",
    app: "내 웹·앱 만들기",
    md: "AI 규칙 정리"
  };

  /* 9조합(persona × goal) 맞춤 진단 데이터 */
  var TRACK_MATRIX = {
    office: {
      auto: {
        tag: "맞춤 트랙 · 사무 자동화",
        name: "보고서·메일 반복 작업 줄이기",
        lead: "엑셀·메모·메일에서 매주 반복되는 취합 업무 하나를 버튼 한 번으로 바꿉니다.",
        steps: [
          "세팅 제로화 — 자주 쓰는 문서 폴더와 AI 작업 공간 준비",
          "주간 보고서·요약용 규칙 파일(.md)로 출력 양식 고정",
          "메모 붙여넣기 → 보고서 초안 완성 워크플로우 1개 완성"
        ],
        recommendEp: "ep02",
        recommendLabel: "EP.02 주간 보고서 취합 자동화 규칙(.md)"
      },
      app: {
        tag: "맞춤 트랙 · 실무 도구 제작",
        name: "팀에서 바로 쓰는 간단한 웹 도구",
        lead: "일정·준비물·신청을 정리하는 가벼운 웹 화면을 코딩 없이 직접 만듭니다.",
        steps: [
          "세팅 제로화 — 무료 제작·배포 환경 미리 구성",
          "꼭 필요한 화면 3개만 추리는 1페이지 브리프 작성",
          "AI와 대화하며 화면 완성 후 팀원 공유 링크로 배포"
        ],
        recommendEp: "ep03",
        recommendLabel: "EP.03 알림장 문자 → 가족 캘린더 데모 & 템플릿"
      },
      md: {
        tag: "맞춤 트랙 · AI 규칙 입문",
        name: "매번 설명하지 않아도 되는 나만의 AI 규칙",
        lead: "원하는 말투·양식·금지사항을 문서 한 장으로 정리해 어떤 대화에서도 같은 품질을 얻습니다.",
        steps: [
          "세팅 제로화 — 규칙 파일을 관리할 작업 폴더 구성",
          "내 직무 맞춤 기본 규칙 파일(.md) 한 장 완성",
          "자주 쓰는 업무 지시문 3세트를 재사용 템플릿으로 묶기"
        ],
        recommendEp: "ep01",
        recommendLabel: "EP.01 비개발자 기본 AI 규칙 파일(.md)"
      }
    },
    ceo: {
      auto: {
        tag: "맞춤 트랙 · 대표 시간 확보",
        name: "견적·문의·주문 정리 혼자 끝내기",
        lead: "대표가 직접 손으로 하던 반복 응대와 서류 정리를 AI에게 맡겨 본업 시간을 확보합니다.",
        steps: [
          "세팅 제로화 — 실제 문의·견적 양식 기반 환경 준비",
          "고객 응대 톤·견적 항목·금지 표현을 규칙(.md)으로 고정",
          "문의 복사 → 분류·답변 초안·정리표 자동 생성 완성"
        ],
        recommendEp: "ep02",
        recommendLabel: "EP.02 메모·요청 자동 정리 규칙(.md)"
      },
      app: {
        tag: "맞춤 트랙 · 1인 사업 웹페이지",
        name: "소개·문의·예약을 받는 내 페이지",
        lead: "외주 전에 내 사업에 꼭 맞는 1페이지 안내·신청 페이지를 직접 만들고 바로 공유합니다.",
        steps: [
          "세팅 제로화 — GitHub Pages 등 무료 배포 환경 세팅",
          "안내·입력·확인 3화면 중심의 브리프(.md) 작성",
          "AI와 함께 디자인·문구 완성 후 모바일 확인 및 공개"
        ],
        recommendEp: "ep04",
        recommendLabel: "EP.04 1페이지 웹·앱 화면 3개 브리프(.md)"
      },
      md: {
        tag: "맞춤 트랙 · 브랜드 AI 기준서",
        name: "우리 가게·회사 말투를 지키는 규칙 문서",
        lead: "홍보 글, 안내 문자, 고객 답변이 들쭉날쭉하지 않도록 기준 문서(.md)를 만듭니다.",
        steps: [
          "세팅 제로화 — 사업 정보·자주 묻는 질문 정리 공간 마련",
          "브랜드 톤·금지 문구·응대 원칙을 담은 .md 작성",
          "블로그·안내문·상담 답변까지 한 문서로 일관 생성"
        ],
        recommendEp: "ep01",
        recommendLabel: "EP.01 기본 AI 규칙 파일(.md)"
      }
    },
    maker: {
      auto: {
        tag: "맞춤 트랙 · 팀 자동화 도입",
        name: "팀 반복 업무 표준화 & 첫 파이프라인",
        lead: "혼자 쓰는 수준을 넘어 팀원이 그대로 따라 쓸 수 있는 반복 업무 자동화 1호기를 구축합니다.",
        steps: [
          "세팅 제로화 — 팀 공유 가능한 템플릿 폴더·입출력 구조 설계",
          "예외 처리·검수 기준을 포함한 실무용 규칙(.md) 정립",
          "반복 업무 1개 시범 적용 + 팀원용 사용 순서 문서화"
        ],
        recommendEp: "ep02",
        recommendLabel: "EP.02 주간 보고서 취합 자동화 규칙(.md)"
      },
      app: {
        tag: "맞춤 트랙 · 사내 미니앱 프로토타입",
        name: "현업 검증용 사내 도구 빠르게 띄우기",
        lead: "큰 개발 요청 전에 실제로 눌러보고 피드백 받을 수 있는 프로토타입을 먼저 완성합니다.",
        steps: [
          "세팅 제로화 — 정적 프로토타입·버전 관리 환경 준비",
          "업무 흐름에 맞춘 핵심 3화면 브리프(.md) 확정",
          "데모 화면 구현 후 유관 부서 테스트 및 고도화 기준 도출"
        ],
        recommendEp: "ep04",
        recommendLabel: "EP.04 1페이지 웹·앱 화면 3개 브리프(.md)"
      },
      md: {
        tag: "맞춤 트랙 · 운영 거버넌스",
        name: "팀 단위 AI 협업 규칙(AGENTS.md) 체계화",
        lead: "AI 출력 품질 편차와 보안 실수를 줄이는 팀 공통 규칙·체크리스트를 설계합니다.",
        steps: [
          "세팅 제로화 — 규칙 파일 위치와 버전 관리 구조 정리",
          "보안 금지사항·응답 형식·확인 절차를 명문화",
          "신규 업무에도 복제해 쓰는 표준 템플릿 세트로 배포"
        ],
        recommendEp: "ep01",
        recommendLabel: "EP.01 기본 AI 규칙 파일(.md)"
      }
    }
  };

  var PROJECT_BRIEF_TEMPLATE = [
    "[AI업무자동화 스튜디오 · 제작·자동화 의뢰 메모]",
    "1. 업종 / 팀 규모: (예: 세무사무소 4명 / 1인 쇼핑몰)",
    "2. 자동화하거나 만들고 싶은 업무: (예: 주간 보고서 취합, 견적 시뮬레이터, 예약 페이지)",
    "3. 현재 작업 방식 및 소요 시간: (예: 엑셀·카톡 수작업, 주 8시간)",
    "4. 희망 방식: [ ] 제작·자동화 의뢰  [ ] 1:1 교육으로 직접 제작  [ ] 상담 후 결정",
    "5. 희망 완료 시기 / 참고 링크:"
  ].join("\n");

  var EDU_BRIEF_TEMPLATE = [
    "[AI 바로알기 · 1:1 교육 신청 메모]",
    "1. 현재 상황: (예: 40·50대 비전공자 사무직 / 1인 사업)",
    "2. AI 사용 경험: (예: ChatGPT 질문만 해봄 / 처음 시작)",
    "3. 수업으로 완성하고 싶은 업무 도구 1개: (예: 주간 보고서 자동 정리)",
    "4. 희망 진행 시간대: (예: 평일 저녁 / 주말 오전)"
  ].join("\n");

  var ARROW_SVG =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  var state = {
    config: DEFAULT_CONFIG,
    episodes: DEFAULT_EPISODES,
    activeFilter: "전체",
    highlightedEpId: null,
    picked: { persona: null, goal: null },
    sim: { weekly: 8, people: 3, monthlySaved: 73, yearlySaved: 876 },
    templateCache: {},
    activeTemplate: null
  };

  /* ── 유틸 ─────────────────────────────────── */
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("on");
    }, 2400);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(
        function () {
          showToast(successMsg || "복사했습니다");
        },
        function () {
          fallbackCopy(text, successMsg);
        }
      );
    }
    fallbackCopy(text, successMsg);
    return Promise.resolve();
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg || "복사했습니다");
    } catch (e) {
      showToast("복사에 실패했습니다. 미리보기에서 직접 선택해 주세요.");
    }
    document.body.removeChild(ta);
  }

  function buildFormUrl(extra, mode) {
    var base = state.config.formUrl || DEFAULT_CONFIG.formUrl;
    if (mode === "edu" && state.config.educationFormUrl) {
      base = state.config.educationFormUrl;
    } else if (mode === "project" && state.config.projectFormUrl) {
      base = state.config.projectFormUrl;
    }
    var map = state.config.formPrefill || {};
    var params = new URLSearchParams();
    if (mode && map.type) {
      params.set(map.type, mode === "project" ? "제작·자동화 의뢰" : "1:1 교육 신청");
    }
    if (extra && extra.persona && map.persona) params.set(map.persona, extra.persona);
    if (extra && extra.goal && map.goal) params.set(map.goal, extra.goal);
    if (extra && extra.track && map.track) params.set(map.track, extra.track);
    if (extra && extra.savedHours && map.savedHours) params.set(map.savedHours, extra.savedHours);
    var qs = params.toString();
    if (!qs) return base;
    return base + (base.indexOf("?") === -1 ? "?" : "&") + qs;
  }

  function getActiveFormExtra() {
    var extra = {
      savedHours: state.sim.monthlySaved + "시간/월 (연 " + state.sim.yearlySaved + "시간)"
    };
    if (state.picked.persona && state.picked.goal) {
      var track = TRACK_MATRIX[state.picked.persona][state.picked.goal];
      extra.persona = PERSONA_LABELS[state.picked.persona];
      extra.goal = GOAL_LABELS[state.picked.goal];
      extra.track = track.name;
    }
    return extra;
  }

  function syncFormLinks() {
    var extra = getActiveFormExtra();
    Array.prototype.forEach.call(document.querySelectorAll("[data-form-link]"), function (a) {
      var mode = a.getAttribute("data-form-link") || "";
      a.href = buildFormUrl(extra, mode);
    });
  }

  /* ── 테마 토글 ────────────────────────────── */
  function initTheme() {
    var saved = null;
    try {
      saved = localStorage.getItem("ai-worklab-theme");
    } catch (e) {}
    var initial = saved === "dark" || saved === "light" ? saved : "light";
    applyTheme(initial);

    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem("ai-worklab-theme", next);
        } catch (e) {}
      });
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.textContent = theme === "dark" ? "라이트 모드" : "다크 모드";
      btn.setAttribute("aria-label", theme === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환");
    }
  }

  /* ── 유튜브 채널 링크 연동 ─────────────────── */
  function syncYoutubeLinks() {
    var url = (state.config.youtubeChannelUrl || "").trim();
    var els = document.querySelectorAll("[data-yt-link]");
    Array.prototype.forEach.call(els, function (el) {
      if (url) {
        el.href = url;
        el.hidden = false;
      } else {
        el.hidden = true;
      }
    });
    var note = document.getElementById("ytPendingNote");
    if (note) note.hidden = Boolean(url);
  }

  /* ── 무료 자료 & 영상 아카이브 ─────────────── */
  function renderFilters() {
    var row = document.getElementById("libFilters");
    if (!row) return;
    var cats = ["전체"];
    state.episodes.forEach(function (ep) {
      if (cats.indexOf(ep.category) === -1) cats.push(ep.category);
    });
    row.innerHTML = cats
      .map(function (c) {
        var pressed = c === state.activeFilter ? "true" : "false";
        return (
          '<button type="button" class="filter-btn" data-filter="' +
          escapeHtml(c) +
          '" aria-pressed="' +
          pressed +
          '">' +
          escapeHtml(c) +
          "</button>"
        );
      })
      .join("");
  }

  function renderEpisodes() {
    var grid = document.getElementById("libGrid");
    if (!grid) return;
    var list = state.episodes.filter(function (ep) {
      return state.activeFilter === "전체" || ep.category === state.activeFilter;
    });
    grid.innerHTML = list
      .map(function (ep) {
        var hl = ep.id === state.highlightedEpId ? " is-highlighted" : "";
        var videoBtn = ep.videoUrl
          ? '<a class="btn btn-secondary btn-sm" href="' +
            escapeHtml(ep.videoUrl) +
            '" target="_blank" rel="noopener noreferrer">영상 보기</a>'
          : "";
        var demoBtn = ep.demoUrl
          ? '<a class="btn btn-dark btn-sm" href="' + escapeHtml(ep.demoUrl) + '">데모 열기</a>'
          : "";
        return (
          '<article class="ep-card' +
          hl +
          '" id="card-' +
          escapeHtml(ep.id) +
          '">' +
          "<div>" +
          '<div class="ep-card-top">' +
          '<span class="ep-num">EP.' +
          escapeHtml(ep.ep) +
          "</span>" +
          '<span class="ep-tag">' +
          escapeHtml(ep.category) +
          " · " +
          escapeHtml(ep.tag) +
          "</span>" +
          "</div>" +
          "<h3>" +
          escapeHtml(ep.title) +
          "</h3>" +
          "<p>" +
          escapeHtml(ep.summary) +
          "</p>" +
          "</div>" +
          '<div class="ep-actions">' +
          '<button type="button" class="btn btn-secondary btn-sm" data-preview-ep="' +
          escapeHtml(ep.id) +
          '">미리보기</button>' +
          '<button type="button" class="btn btn-primary btn-sm" data-copy-ep="' +
          escapeHtml(ep.id) +
          '">복사하기</button>' +
          '<a class="btn btn-secondary btn-sm" href="' +
          escapeHtml(ep.templatePath) +
          '" download="' +
          escapeHtml(ep.templateFile) +
          '">.md 받기</a>' +
          demoBtn +
          videoBtn +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function findEpisode(id) {
    for (var i = 0; i < state.episodes.length; i++) {
      if (state.episodes[i].id === id) return state.episodes[i];
    }
    return null;
  }

  function loadTemplateText(ep) {
    if (state.templateCache[ep.id]) {
      return Promise.resolve(state.templateCache[ep.id]);
    }
    return fetch(ep.templatePath)
      .then(function (r) {
        if (!r.ok) throw new Error("fetch failed");
        return r.text();
      })
      .then(function (text) {
        state.templateCache[ep.id] = text;
        return text;
      });
  }

  function openTemplateModal(epId) {
    var ep = findEpisode(epId);
    if (!ep) return;
    var modal = document.getElementById("tplModal");
    var title = document.getElementById("tplModalTitle");
    var code = document.getElementById("tplModalCode");
    var dl = document.getElementById("tplModalDownload");
    if (!modal || !title || !code || !dl) return;

    state.activeTemplate = ep;
    title.textContent = "EP." + ep.ep + " · " + ep.title;
    code.textContent = "템플릿을 불러오는 중입니다...";
    dl.href = ep.templatePath;
    dl.download = ep.templateFile;
    modal.hidden = false;
    document.body.style.overflow = "hidden";

    loadTemplateText(ep)
      .then(function (text) {
        code.textContent = text;
      })
      .catch(function () {
        code.textContent = "미리보기를 불러오지 못했습니다. 아래 '.md 받기' 버튼으로 내려받아 주세요.";
      });
  }

  function closeModal(modalId) {
    var modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = true;
    if (
      document.getElementById("tplModal").hidden &&
      document.getElementById("lightboxModal").hidden
    ) {
      document.body.style.overflow = "";
    }
  }

  function initLibraryEvents() {
    var filterRow = document.getElementById("libFilters");
    if (filterRow) {
      filterRow.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-filter]");
        if (!btn) return;
        state.activeFilter = btn.getAttribute("data-filter");
        renderFilters();
        renderEpisodes();
      });
    }

    document.addEventListener("click", function (e) {
      var prevBtn = e.target.closest("[data-preview-ep]");
      if (prevBtn) {
        openTemplateModal(prevBtn.getAttribute("data-preview-ep"));
        return;
      }
      var copyBtn = e.target.closest("[data-copy-ep]");
      if (copyBtn) {
        var ep = findEpisode(copyBtn.getAttribute("data-copy-ep"));
        if (!ep) return;
        loadTemplateText(ep)
          .then(function (text) {
            copyText(text, "EP." + ep.ep + " 템플릿을 복사했습니다");
          })
          .catch(function () {
            showToast("복사하려면 미리보기 또는 .md 받기를 이용해 주세요");
          });
        return;
      }
      var closeTarget = e.target.closest("[data-close-modal]");
      if (closeTarget) {
        closeModal(closeTarget.getAttribute("data-close-modal"));
        return;
      }
      var briefBtn = e.target.closest("[data-copy-brief]");
      if (briefBtn) {
        var kind = briefBtn.getAttribute("data-copy-brief");
        if (kind === "project") {
          copyText(PROJECT_BRIEF_TEMPLATE, "제작·자동화 의뢰 메모 양식을 복사했습니다");
        } else {
          copyText(EDU_BRIEF_TEMPLATE, "1:1 교육 신청 메모 양식을 복사했습니다");
        }
      }
    });

    var tplModal = document.getElementById("tplModal");
    if (tplModal) {
      tplModal.addEventListener("click", function (e) {
        if (e.target === tplModal) closeModal("tplModal");
      });
    }

    var tplCopyBtn = document.getElementById("tplModalCopy");
    if (tplCopyBtn) {
      tplCopyBtn.addEventListener("click", function () {
        if (!state.activeTemplate) return;
        var text = document.getElementById("tplModalCode").textContent;
        copyText(text, "템플릿 전체 내용을 복사했습니다");
      });
    }
  }

  /* ── ?ep=XX 유입 배너 ─────────────────────── */
  function initEpisodeBanner() {
    var params = new URLSearchParams(window.location.search);
    var raw = params.get("ep");
    if (!raw) return;
    var norm = raw.toLowerCase().replace(/^ep/, "").padStart(2, "0");
    var matched = null;
    for (var i = 0; i < state.episodes.length; i++) {
      if (state.episodes[i].ep === norm || state.episodes[i].id.toLowerCase() === raw.toLowerCase()) {
        matched = state.episodes[i];
        break;
      }
    }
    if (!matched) return;

    state.highlightedEpId = matched.id;
    state.activeFilter = "전체";
    renderFilters();
    renderEpisodes();

    var banner = document.getElementById("epBanner");
    var tag = document.getElementById("epBannerTag");
    var text = document.getElementById("epBannerText");
    var cta = document.getElementById("epBannerCta");
    var closeBtn = document.getElementById("epBannerClose");
    if (!banner || !tag || !text || !cta) return;

    tag.textContent = "EP." + matched.ep;
    text.textContent = "방금 보신 영상의 실습 자료가 아래에 준비되어 있습니다 — " + matched.title;
    cta.href = "#card-" + matched.id;
    banner.hidden = false;

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        banner.hidden = true;
      });
    }
  }

  /* ── 라이트박스 ───────────────────────────── */
  function initLightbox() {
    var modal = document.getElementById("lightboxModal");
    var img = document.getElementById("lightboxImg");
    var cap = document.getElementById("lightboxCaption");
    if (!modal || !img || !cap) return;

    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-zoom-src]");
      if (!btn) return;
      img.src = btn.getAttribute("data-zoom-src");
      img.alt = btn.getAttribute("data-zoom-alt") || "";
      cap.textContent = btn.getAttribute("data-zoom-alt") || "";
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    });

    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal("lightboxModal");
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeModal("tplModal");
        closeModal("lightboxModal");
      }
    });
  }

  /* ── 9조합 맞춤 진단 어드바이저 ───────────── */
  function renderAdvisor() {
    var resultBox = document.getElementById("advResult");
    if (!resultBox || !state.picked.persona || !state.picked.goal) return;

    var pKey = state.picked.persona;
    var gKey = state.picked.goal;
    var t = TRACK_MATRIX[pKey][gKey];
    var stepsHtml = t.steps
      .map(function (s, idx) {
        return '<li><span class="n">' + (idx + 1) + "</span><span>" + escapeHtml(s) + "</span></li>";
      })
      .join("");

    var isProjectPrimary = pKey === "maker" || (pKey === "ceo" && gKey !== "md");
    var recLabel = isProjectPrimary ? "추천: 제작·자동화 의뢰" : "추천: 1:1 실전 교육";
    var primaryMode = isProjectPrimary ? "project" : "edu";
    var primaryText = isProjectPrimary ? "이 범위로 제작 의뢰하기" : "이 순서로 교육 신청하기";
    var secondaryMode = isProjectPrimary ? "edu" : "project";
    var secondaryText = isProjectPrimary ? "직접 배우기(교육)" : "맡기기(제작 의뢰)";

    var summaryText = [
      "[AI 바로알기 · 30초 맞춤 진단 결과]",
      "- 현재 상황: " + PERSONA_LABELS[pKey],
      "- 가장 급한 목표: " + GOAL_LABELS[gKey],
      "- 추천 진행 방식: " + (isProjectPrimary ? "제작·자동화 의뢰 (또는 교육 병행)" : "1:1 실전 교육"),
      "- 추천 트랙: " + t.name,
      "- 예상 절감 시간(시뮬레이터 기준): 월 " + state.sim.monthlySaved + "시간 (연 " + state.sim.yearlySaved + "시간)",
      "- 진행 순서:",
      "  1) " + t.steps[0],
      "  2) " + t.steps[1],
      "  3) " + t.steps[2],
      "- 추천 무료 자료: " + t.recommendLabel
    ].join("\n");

    var extra = {
      persona: PERSONA_LABELS[pKey],
      goal: GOAL_LABELS[gKey],
      track: t.name,
      savedHours: state.sim.monthlySaved + "시간/월 (연 " + state.sim.yearlySaved + "시간)"
    };
    var primaryUrl = buildFormUrl(extra, primaryMode);
    var secondaryUrl = buildFormUrl(extra, secondaryMode);

    resultBox.innerHTML =
      '<div class="track-card">' +
      '<div class="track-head">' +
      '<div class="track-tag-row">' +
      '<span class="track-tag">' +
      escapeHtml(recLabel) +
      "</span>" +
      '<span class="track-persona">' +
      escapeHtml(PERSONA_LABELS[pKey]) +
      "</span>" +
      "</div>" +
      "<h4>" +
      escapeHtml(t.name) +
      "</h4>" +
      "<p>" +
      escapeHtml(t.lead) +
      "</p>" +
      "</div>" +
      '<div class="track-body">' +
      '<ul class="track-steps">' +
      stepsHtml +
      "</ul>" +
      '<div class="track-recommend"><strong>먼저 받아볼 무료 자료:</strong> ' +
      escapeHtml(t.recommendLabel) +
      "</div>" +
      '<div class="track-actions">' +
      '<div class="track-actions-row">' +
      '<button type="button" class="btn btn-secondary btn-sm" data-preview-ep="' +
      escapeHtml(t.recommendEp) +
      '">추천 자료 미리보기</button>' +
      '<button type="button" class="btn btn-secondary btn-sm" id="copyAdvisorSummary">진단 요약 복사</button>' +
      "</div>" +
      '<a class="btn btn-primary btn-full" data-form-link="' +
      primaryMode +
      '" href="' +
      escapeHtml(primaryUrl) +
      '">' +
      escapeHtml(primaryText) +
      " " +
      ARROW_SVG +
      "</a>" +
      '<a class="btn btn-secondary btn-sm btn-full" data-form-link="' +
      secondaryMode +
      '" href="' +
      escapeHtml(secondaryUrl) +
      '">' +
      escapeHtml(secondaryText) +
      "으로 문의하기</a>" +
      "</div>" +
      "</div>" +
      "</div>";

    var copySummaryBtn = document.getElementById("copyAdvisorSummary");
    if (copySummaryBtn) {
      copySummaryBtn.addEventListener("click", function () {
        copyText(summaryText, "맞춤 진단 요약을 복사했습니다");
      });
    }
    syncFormLinks();
  }

  function initAdvisor() {
    var personaRow = document.getElementById("personaRow");
    var goalRow = document.getElementById("goalRow");
    if (!personaRow || !goalRow) return;

    function bind(row, key) {
      row.addEventListener("click", function (e) {
        var btn = e.target.closest(".chip");
        if (!btn) return;
        Array.prototype.forEach.call(row.querySelectorAll(".chip"), function (c) {
          c.setAttribute("aria-pressed", c === btn ? "true" : "false");
        });
        state.picked[key] = btn.getAttribute("data-" + key);
        renderAdvisor();
      });
    }

    bind(personaRow, "persona");
    bind(goalRow, "goal");
  }

  /* ── 시간 절감 시뮬레이터 ─────────────────── */
  function initSimulator() {
    var sWeek = document.getElementById("sWeek");
    var sPeople = document.getElementById("sPeople");
    var oWeek = document.getElementById("oWeek");
    var oPeople = document.getElementById("oPeople");
    var rMonth = document.getElementById("rMonth");
    var rYear = document.getElementById("rYear");
    var rDays = document.getElementById("rDays");
    var rTotal = document.getElementById("rTotal");
    var rLeft = document.getElementById("rLeft");
    var barBefore = document.getElementById("barBefore");
    var barAfter = document.getElementById("barAfter");
    if (!sWeek || !sPeople) return;

    function fill(el) {
      var pct = ((el.value - el.min) / (el.max - el.min)) * 100;
      el.style.setProperty("--fill", pct + "%");
    }

    function calc() {
      var w = +sWeek.value;
      var p = +sPeople.value;
      var total = w * 4.345 * p;
      var saved = total * 0.7;
      var left = total - saved;

      state.sim.weekly = w;
      state.sim.people = p;
      state.sim.monthlySaved = Math.round(saved);
      state.sim.yearlySaved = Math.round(saved * 12);

      oWeek.textContent = w + "시간";
      oPeople.textContent = p + "명";
      rMonth.textContent = state.sim.monthlySaved.toLocaleString("ko-KR");
      rYear.textContent = state.sim.yearlySaved.toLocaleString("ko-KR") + "시간";
      rDays.textContent = ((saved * 12) / 8).toFixed(1) + "일";
      rTotal.textContent = Math.round(total).toLocaleString("ko-KR") + "시간";
      rLeft.textContent = Math.round(left).toLocaleString("ko-KR") + "시간";
      barBefore.style.width = "100%";
      barAfter.style.width = Math.max(6, (left / total) * 100) + "%";
      fill(sWeek);
      fill(sPeople);
      syncFormLinks();
    }

    sWeek.addEventListener("input", calc);
    sPeople.addEventListener("input", calc);
    calc();
  }

  /* ── 스크롤 리빌 ──────────────────────────── */
  function initReveal() {
    var nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(nodes, function (n) {
        n.classList.add("is-visible");
      });
      return;
    }
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    Array.prototype.forEach.call(nodes, function (n) {
      obs.observe(n);
    });
  }

  /* ── 데이터 로드 & 시작 ───────────────────── */
  function loadJson(url, fallback) {
    return fetch(url)
      .then(function (r) {
        if (!r.ok) throw new Error("http " + r.status);
        return r.json();
      })
      .catch(function () {
        return fallback;
      });
  }

  initTheme();
  initLibraryEvents();
  initLightbox();
  initAdvisor();
  initSimulator();
  initReveal();
  renderFilters();
  renderEpisodes();
  syncYoutubeLinks();
  syncFormLinks();

  Promise.all([
    loadJson("data/site-config.json", DEFAULT_CONFIG),
    loadJson("data/episodes.json", DEFAULT_EPISODES)
  ]).then(function (res) {
    state.config = res[0] || DEFAULT_CONFIG;
    if (Array.isArray(res[1]) && res[1].length > 0) {
      state.episodes = res[1];
    }
    renderFilters();
    renderEpisodes();
    syncYoutubeLinks();
    syncFormLinks();
    initEpisodeBanner();
  });
})();
