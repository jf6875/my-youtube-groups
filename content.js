(() => {
  if (!window.location.hostname.includes("youtube.com")) return;

  // === 1. Default Starter Configuration (Clean Public Release) ===
  const DEFAULT_GROUPS = {
    Favorites: []
  };

  // === 2. Storage Keys & State Management ===
  const STORAGE_KEYS = {
    GROUPS: "my_yt_groups_data",
    CACHE: "my_yt_name_cache",
    OPEN: "my_yt_open_folders",
    HANDLES: "my_yt_handle_map",
    LANG: "my_yt_lang"
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LANG);
      if (saved === "zh" || saved === "en") return saved;
    } catch {}
    return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
  }

  let currentLang = detectInitialLang();
  let userGroups = loadJSON(STORAGE_KEYS.GROUPS, DEFAULT_GROUPS);
  let rawCache = loadJSON(STORAGE_KEYS.CACHE, {});
  let openFolders = new Set(loadJSON(STORAGE_KEYS.OPEN, ["Favorites"]));
  let handleMap = loadJSON(STORAGE_KEYS.HANDLES, {}); // Cache: "@handle" -> "UC..."
  let searchQuery = "";

  function saveGroups() {
    localStorage.setItem(STORAGE_KEYS.GROUPS, JSON.stringify(userGroups));
  }

  function saveCache() {
    localStorage.setItem(STORAGE_KEYS.CACHE, JSON.stringify(rawCache));
  }

  function saveOpenFolders() {
    localStorage.setItem(STORAGE_KEYS.OPEN, JSON.stringify([...openFolders]));
  }

  function saveHandles() {
    localStorage.setItem(STORAGE_KEYS.HANDLES, JSON.stringify(handleMap));
  }

  function saveLang() {
    localStorage.setItem(STORAGE_KEYS.LANG, currentLang);
  }

  // === 3. Bilingual UI Dictionary (English & Traditional Chinese) ===
  const I18N = {
    en: {
      headerTitle: "Subscription Groups",
      newFolderTooltip: "New folder",
      newFolderPrompt: "Enter a name for the new folder:",
      folderCreated: name => `✅ Created folder "${name}"`,
      duplicateFolder: "⚠️ A folder with this name already exists",
      langTooltip: "Switch language (繁體中文 / English)",
      langSwitched: "🌐 Language switched to English",
      exportTooltip: "Export groups backup (JSON)",
      importTooltip: "Import groups backup (JSON)",
      exportSuccess: "✅ Backup exported successfully",
      importSuccess: count => `✅ Imported ${count} group(s) successfully!`,
      importError: "❌ Import failed: Invalid JSON backup format",
      searchPlaceholder: "🔍 Search channels or folders...",
      renameTooltip: "Rename folder",
      renamePrompt: "Rename folder:",
      renamedToast: name => `✅ Renamed to "${name}"`,
      deleteTooltip: "Delete folder",
      deleteConfirm: name =>
        `Delete folder "${name}"?\n(This only removes the folder tag and will NOT unsubscribe you from any YouTube channels.)`,
      deletedToast: name => `🗑️ Deleted folder "${name}"`,
      movedToFolder: name => `Moved to "${name}"`,
      removeChannelTooltip: group => `Remove from "${group}"`,
      confirmRemoveTooltip: "Click again to remove",
      removedChannelToast: (ch, group) => `Removed ${ch} from "${group}"`,
      emptySearch: "No matching channels or folders",
      emptyGroups: "No folders yet. Click ➕ to create one!",
      emptyFolderHint: "Empty folder",
      btnGrouped: count => `📁 Grouped (${count}) ▾`,
      btnGroupedTitle: list => `In folders: ${list.join(", ")}`,
      btnGroup: "📁 Group ▾",
      btnGroupTitle: "Add this channel to a folder",
      btnLoading: "Loading...",
      channelIdError: "⚠️ Could not resolve channel ID yet. Please try again in a moment.",
      addInputPlaceholder: "+ New folder name...",
      addBtn: "Add",
      addedToExisting: name => `Added to existing folder "${name}"`,
      createdAndAdded: name => `✅ Created and added to "${name}"`
    },
    zh: {
      headerTitle: "訂閱組別",
      newFolderTooltip: "新增分組資料夾",
      newFolderPrompt: "請輸入新分組名稱：",
      folderCreated: name => `✅ 已建立分組「${name}」`,
      duplicateFolder: "⚠️ 此分組名稱已存在",
      langTooltip: "切換語言 (繁體中文 / English)",
      langSwitched: "🌐 已切換為繁體中文",
      exportTooltip: "匯出分組備份 (JSON)",
      importTooltip: "匯入分組備份 (JSON)",
      exportSuccess: "✅ 已匯出分組備份檔",
      importSuccess: count => `✅ 成功匯入 ${count} 個分組設定！`,
      importError: "❌ 匯入失敗：JSON 檔案格式不正確",
      searchPlaceholder: "🔍 搜尋頻道或分組...",
      renameTooltip: "重新命名分組",
      renamePrompt: "重新命名分組：",
      renamedToast: name => `✅ 已改名為「${name}」`,
      deleteTooltip: "刪除此分組",
      deleteConfirm: name =>
        `確定要刪除分組「${name}」嗎？\n（僅移除分組標籤，不會取消訂閱 YouTube 頻道）`,
      deletedToast: name => `🗑️ 已刪除分組「${name}」`,
      movedToFolder: name => `已移動至「${name}」`,
      removeChannelTooltip: group => `從「${group}」移除`,
      confirmRemoveTooltip: "再次點擊確認移除",
      removedChannelToast: (ch, group) => `已從「${group}」移除 ${ch}`,
      emptySearch: "找不到符合的頻道或分組",
      emptyGroups: "尚無任何分組，點擊右上角 ➕ 建立",
      emptyFolderHint: "尚無頻道",
      btnGrouped: count => `📁 已分組 (${count}) ▾`,
      btnGroupedTitle: list => `所屬分組：${list.join("、")}`,
      btnGroup: "📁 分組 ▾",
      btnGroupTitle: "將此頻道加入分組",
      btnLoading: "讀取中...",
      channelIdError: "⚠️ 暫時無法取得頻道 ID，請稍候再試",
      addInputPlaceholder: "+ 輸入新分組名稱...",
      addBtn: "新增",
      addedToExisting: name => `已加入既有分組「${name}」`,
      createdAndAdded: name => `✅ 已建立並加入「${name}」`
    }
  };

  function t(key, ...args) {
    const dict = I18N[currentLang] || I18N.en;
    const val = dict[key];
    return typeof val === "function" ? val(...args) : val;
  }

  // Backward-compatible cache accessor (supports legacy string entries & { name, avatar } objects)
  function getChannelCache(id) {
    const entry = rawCache[id];
    if (!entry) return { name: null, avatar: null };
    if (typeof entry === "string") return { name: entry, avatar: null };
    return { name: entry.name || null, avatar: entry.avatar || null };
  }

  function setChannelCache(id, name, avatar) {
    if (!id) return;
    const prev = getChannelCache(id);
    rawCache[id] = {
      name: name || prev.name || id,
      avatar: avatar || prev.avatar || null
    };
    saveCache();
  }

  // === 4. Utility Helpers (100% Trusted Types Compliant - Pure String Decoding) ===
  const HTML_ENTITIES = {
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&apos;": "'",
    "&nbsp;": " "
  };

  function decodeHTML(str) {
    if (!str) return "";
    return str
      .replace(/&(amp|lt|gt|quot|apos|nbsp);/g, m => HTML_ENTITIES[m] || m)
      .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
      .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)));
  }

  function showToast(message) {
    let toast = document.getElementById("my-yt-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "my-yt-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  // Prevent YouTube player hotkeys (Space, K, F, M, etc.) from firing while typing in inputs
  function stopYouTubeHotkeys(inputEl) {
    ["keydown", "keyup", "keypress"].forEach(evt => {
      inputEl.addEventListener(evt, e => e.stopPropagation());
    });
  }

  // === 5. Rate-Limited Background Queue for Channel Names & Avatars ===
  // Capped at 2 concurrent requests to avoid HTTP 429 rate limits from YouTube
  const fetchQueue = [];
  const pendingIds = new Set();
  let activeFetches = 0;
  const MAX_CONCURRENT = 2;

  function enqueueChannelFetch(channelId) {
    if (!channelId) return;
    const cached = getChannelCache(channelId);
    if ((cached.name && cached.avatar) || pendingIds.has(channelId)) return;
    pendingIds.add(channelId);
    fetchQueue.push(channelId);
    processFetchQueue();
  }

  async function processFetchQueue() {
    if (activeFetches >= MAX_CONCURRENT || fetchQueue.length === 0) return;
    activeFetches++;
    const channelId = fetchQueue.shift();

    try {
      const res = await fetch(`/channel/${channelId}`);
      if (res.ok) {
        const html = await res.text();
        const titleMatch =
          html.match(/<meta property="og:title" content="(.*?)">/) ||
          html.match(/<title>(.*?) - YouTube<\/title>/);
        const imgMatch = html.match(/<meta property="og:image" content="(.*?)">/);

        const cleanName = titleMatch?.[1] ? decodeHTML(titleMatch[1]) : null;
        let avatarUrl = imgMatch?.[1] || null;
        if (avatarUrl) avatarUrl = avatarUrl.replace(/=s\d+/, "=s48");

        if (cleanName || avatarUrl) {
          setChannelCache(channelId, cleanName, avatarUrl);
          updateChannelDOM(channelId);
        }
      }
    } catch {
      // Keep fallback ID display on network failure; will retry next time folder is opened
    } finally {
      pendingIds.delete(channelId);
      setTimeout(() => {
        activeFetches--;
        processFetchQueue();
      }, 180);
    }
  }

  function updateChannelDOM(channelId) {
    const { name, avatar } = getChannelCache(channelId);
    document.querySelectorAll(`.my-yt-channel-item[data-channel-id="${channelId}"]`).forEach(el => {
      if (name) el.title = name;
      const nameEl = el.querySelector(".my-yt-ch-name");
      if (nameEl && name) nameEl.textContent = name;

      const avatarWrap = el.querySelector(".my-yt-avatar-wrap");
      if (avatarWrap && avatar && !avatarWrap.querySelector("img")) {
        avatarWrap.replaceChildren();
        const img = document.createElement("img");
        img.src = avatar;
        img.className = "my-yt-avatar";
        img.loading = "lazy";
        avatarWrap.appendChild(img);
      }
    });
  }

  // === 6. Header Toolbar Actions (New Folder, Language Toggle, Export, Import) ===
  function createNewFolder() {
    const rawName = prompt(t("newFolderPrompt"));
    if (rawName === null) return;
    const folderName = rawName.trim();
    if (!folderName) return;

    if (Object.prototype.hasOwnProperty.call(userGroups, folderName)) {
      showToast(t("duplicateFolder"));
      return;
    }

    userGroups[folderName] = [];
    openFolders.add(folderName);
    saveGroups();
    saveOpenFolders();
    renderSidebar();
    showToast(t("folderCreated", folderName));
  }

  function toggleLanguage() {
    currentLang = currentLang === "zh" ? "en" : "zh";
    saveLang();
    closeGlobalMenu();
    renderSidebar();
    updateManageButtonBadge();
    showToast(t("langSwitched"));
  }

  function exportBackup() {
    const now = new Date();
    const pad = n => String(n).padStart(2, "0");
    const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;

    const payload = {
      version: 1,
      exportedAt: now.toISOString(),
      groups: userGroups,
      cache: rawCache
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `youtube-groups-backup-${timestamp}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(t("exportSuccess"));
  }

  // Normalize native backups, flat { "Folder": ["UC..."] } maps, and PocketTube JSON exports
  function normalizeImportedGroups(parsed) {
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Invalid root JSON object");
    }

    let rawGroups = parsed.groups || parsed;
    if (typeof rawGroups === "string") {
      rawGroups = JSON.parse(rawGroups);
    }
    if (!rawGroups || typeof rawGroups !== "object" || Array.isArray(rawGroups)) {
      throw new Error("Invalid groups structure");
    }

    const normalized = {};
    for (const [groupName, list] of Object.entries(rawGroups)) {
      // Skip non-array metadata keys present in full PocketTube backup files
      if (!Array.isArray(list)) continue;
      const cleanIds = [
        ...new Set(
          list
            .map(item => (typeof item === "string" ? item.trim() : item?.id || item?.channelId || ""))
            .filter(Boolean)
        )
      ];
      normalized[groupName] = cleanIds;
    }

    // Allow importing an intentionally empty native backup `{ groups: {} }`,
    // otherwise require at least one valid array group entry
    if (Object.keys(normalized).length === 0 && !parsed.groups) {
      throw new Error("No valid folder arrays found");
    }

    return normalized;
  }

  function importBackup() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json,.json";
    input.addEventListener("change", () => {
      const file = input.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          const importedGroups = normalizeImportedGroups(parsed);
          userGroups = importedGroups;

          if (parsed.cache && typeof parsed.cache === "object" && !Array.isArray(parsed.cache)) {
            rawCache = { ...rawCache, ...parsed.cache };
            saveCache();
          }

          saveGroups();
          renderSidebar();
          updateManageButtonBadge();
          showToast(t("importSuccess", Object.keys(importedGroups).length));
        } catch {
          showToast(t("importError"));
        }
      };
      reader.readAsText(file);
    });
    input.click();
  }

  // === 7. Sidebar Rendering & Drag-and-Drop Sorting ===
  function navigateToChannel(id) {
    const targetUrl = `/channel/${id}`;
    const app = document.querySelector("ytd-app");
    if (app) {
      app.dispatchEvent(
        new CustomEvent("yt-navigate", {
          bubbles: true,
          composed: true,
          detail: {
            endpoint: {
              commandMetadata: {
                webCommandMetadata: {
                  url: targetUrl,
                  webPageType: "WEB_PAGE_TYPE_CHANNEL",
                  rootVe: 3611
                }
              },
              browseEndpoint: { browseId: id }
            }
          }
        })
      );
    } else {
      window.location.href = targetUrl;
    }
  }

  function renderSidebar() {
    const sections = document.querySelector("ytd-app #guide-inner-content #sections");
    if (!sections) return;

    // 1. Preserve scroll positions for the outer guide sidebar and open folders
    const guideInner = document.getElementById("guide-inner-content");
    const outerScrollTop = guideInner ? guideInner.scrollTop : 0;
    const folderScrollMap = {};
    document.querySelectorAll(".my-yt-folder").forEach(f => {
      const name = f.dataset.groupName;
      const list = f.querySelector(".my-yt-channel-list");
      if (name && list && list.scrollTop > 0) {
        folderScrollMap[name] = list.scrollTop;
      }
    });

    let container = document.getElementById("my-yt-groups");
    if (!container) {
      container = document.createElement("div");
      container.id = "my-yt-groups";
      sections.prepend(container);
    } else if (!sections.contains(container)) {
      sections.prepend(container);
    }

    const activeIsSearch = document.activeElement?.classList?.contains("my-yt-search");
    const cursorPos = activeIsSearch ? document.activeElement.selectionStart : null;

    // Safely clear children without violating YouTube TrustedHTML CSP
    container.replaceChildren();

    // Header Row + 4 Unified Action Buttons
    const headerRow = document.createElement("div");
    headerRow.className = "my-yt-header-row";

    const headerTitle = document.createElement("div");
    headerTitle.className = "my-yt-header";
    headerTitle.textContent = t("headerTitle");

    const toolsDiv = document.createElement("div");
    toolsDiv.className = "my-yt-header-tools";

    const newFolderBtn = document.createElement("button");
    newFolderBtn.type = "button";
    newFolderBtn.className = "my-yt-icon-btn";
    newFolderBtn.title = t("newFolderTooltip");
    newFolderBtn.textContent = "➕";
    newFolderBtn.addEventListener("click", createNewFolder);

    const langBtn = document.createElement("button");
    langBtn.type = "button";
    langBtn.className = "my-yt-icon-btn";
    langBtn.title = t("langTooltip");
    langBtn.textContent = "🌐";
    langBtn.addEventListener("click", toggleLanguage);

    const exportBtn = document.createElement("button");
    exportBtn.type = "button";
    exportBtn.className = "my-yt-icon-btn";
    exportBtn.title = t("exportTooltip");
    exportBtn.textContent = "📤";
    exportBtn.addEventListener("click", exportBackup);

    const importBtn = document.createElement("button");
    importBtn.type = "button";
    importBtn.className = "my-yt-icon-btn";
    importBtn.title = t("importTooltip");
    importBtn.textContent = "📥";
    importBtn.addEventListener("click", importBackup);

    toolsDiv.append(newFolderBtn, langBtn, exportBtn, importBtn);
    headerRow.append(headerTitle, toolsDiv);
    container.appendChild(headerRow);

    // Search Filter Input
    const searchInput = document.createElement("input");
    searchInput.type = "text";
    searchInput.className = "my-yt-search";
    searchInput.placeholder = t("searchPlaceholder");
    searchInput.value = searchQuery;
    stopYouTubeHotkeys(searchInput);

    const groupsWrapper = document.createElement("div");
    groupsWrapper.className = "my-yt-groups-wrapper";

    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      renderGroupsList(groupsWrapper);
    });

    container.append(searchInput, groupsWrapper);
    renderGroupsList(groupsWrapper);

    // 2. Restore previously saved scroll positions
    document.querySelectorAll(".my-yt-folder").forEach(f => {
      const name = f.dataset.groupName;
      const list = f.querySelector(".my-yt-channel-list");
      if (name && list && folderScrollMap[name]) {
        list.scrollTop = folderScrollMap[name];
      }
    });
    if (guideInner && outerScrollTop > 0) {
      guideInner.scrollTop = outerScrollTop;
    }

    if (activeIsSearch) {
      searchInput.focus();
      if (cursorPos !== null) searchInput.setSelectionRange(cursorPos, cursorPos);
    }
  }

  // Transient drag-and-drop state
  let dragState = null; // { type: "folder" | "channel", groupName, channelId }

  function clearDragClasses() {
    document
      .querySelectorAll(".dragging, .drag-over-top, .drag-over-bottom, .drag-over-folder")
      .forEach(el => {
        el.classList.remove("dragging", "drag-over-top", "drag-over-bottom", "drag-over-folder");
      });
  }

  function renderGroupsList(wrapper) {
    wrapper.replaceChildren();
    const keyword = searchQuery.trim().toLowerCase();
    const isDraggable = !keyword; // Disable drag-and-drop while search filtering is active
    const currentChannelId = getCurrentChannelInfoSync().channelId;

    for (const [groupName, channelIds] of Object.entries(userGroups)) {
      const groupMatches = keyword && groupName.toLowerCase().includes(keyword);
      const filteredIds = keyword
        ? channelIds.filter(id => {
            if (groupMatches) return true;
            const { name } = getChannelCache(id);
            return (name || id).toLowerCase().includes(keyword) || id.toLowerCase().includes(keyword);
          })
        : channelIds;

      if (keyword && filteredIds.length === 0 && !groupMatches) continue;

      const isOpen = keyword ? true : openFolders.has(groupName);

      const folder = document.createElement("div");
      folder.className = `my-yt-folder${isOpen ? " open" : ""}`;
	  folder.dataset.groupName = groupName;

      const title = document.createElement("div");
      title.className = "my-yt-folder-title";

      // --- 1. Folder Drag-and-Drop Events ---
      if (isDraggable) {
        title.draggable = true;

        title.addEventListener("dragstart", e => {
          e.stopPropagation();
          dragState = { type: "folder", groupName };
          folder.classList.add("dragging");
          e.dataTransfer.effectAllowed = "move";
        });

        title.addEventListener("dragend", () => {
          dragState = null;
          clearDragClasses();
        });

        title.addEventListener("dragover", e => {
          if (!dragState) return;
          if (dragState.type === "folder" && dragState.groupName !== groupName) {
            e.preventDefault();
            e.stopPropagation();
            const rect = title.getBoundingClientRect();
            const isTop = e.clientY < rect.top + rect.height / 2;
            title.classList.toggle("drag-over-top", isTop);
            title.classList.toggle("drag-over-bottom", !isTop);
          } else if (dragState.type === "channel" && dragState.groupName !== groupName) {
            e.preventDefault();
            e.stopPropagation();
            title.classList.add("drag-over-folder");
          }
        });

        title.addEventListener("dragleave", () => {
          title.classList.remove("drag-over-top", "drag-over-bottom", "drag-over-folder");
        });

        title.addEventListener("drop", e => {
          if (!dragState) return;
          e.preventDefault();
          e.stopPropagation();
          const isTop = title.classList.contains("drag-over-top");
          clearDragClasses();

          // Case A: Reordering folders
          if (dragState.type === "folder" && dragState.groupName !== groupName) {
            const draggedFolder = dragState.groupName;
            dragState = null;

            const keys = Object.keys(userGroups).filter(k => k !== draggedFolder);
            let targetIdx = keys.indexOf(groupName);
            if (!isTop) targetIdx += 1;
            keys.splice(targetIdx, 0, draggedFolder);

            const reordered = {};
            keys.forEach(k => {
              reordered[k] = userGroups[k];
            });
            userGroups = reordered;
            saveGroups();
            renderSidebar();
          }
          // Case B: Dropping a channel directly onto another folder's header
          else if (dragState.type === "channel" && dragState.groupName !== groupName) {
            const { groupName: fromGroup, channelId } = dragState;
            dragState = null;

            userGroups[fromGroup] = userGroups[fromGroup].filter(id => id !== channelId);
            if (!userGroups[groupName].includes(channelId)) {
              userGroups[groupName].push(channelId);
            }
            saveGroups();
            renderSidebar();
            updateManageButtonBadge();
            showToast(t("movedToFolder", groupName));
          }
        });
      }

      const leftPart = document.createElement("div");
      leftPart.className = "my-yt-folder-left";

      const arrowSpan = document.createElement("span");
      arrowSpan.className = "my-yt-arrow";
      arrowSpan.textContent = "▶";

      const labelSpan = document.createElement("span");
      labelSpan.className = "my-yt-folder-name";
      labelSpan.textContent = `📁 ${groupName}`;

      const countSpan = document.createElement("span");
      countSpan.className = "my-yt-folder-count";
      countSpan.textContent = keyword
        ? `${filteredIds.length}/${channelIds.length}`
        : `${channelIds.length}`;

      leftPart.append(arrowSpan, labelSpan, countSpan);

      // Folder Hover Actions (Rename / Delete)
      const actionsPart = document.createElement("div");
      actionsPart.className = "my-yt-folder-actions";

      const renameBtn = document.createElement("button");
      renameBtn.type = "button";
      renameBtn.className = "my-yt-mini-btn";
      renameBtn.title = t("renameTooltip");
      renameBtn.textContent = "✏️";
      renameBtn.addEventListener("click", e => {
        e.stopPropagation();
        const nextName = prompt(t("renamePrompt"), groupName)?.trim();
        if (!nextName || nextName === groupName) return;
        if (Object.prototype.hasOwnProperty.call(userGroups, nextName)) {
          showToast(t("duplicateFolder"));
          return;
        }
        const updated = {};
        for (const [k, v] of Object.entries(userGroups)) {
          updated[k === groupName ? nextName : k] = v;
        }
        userGroups = updated;
        if (openFolders.has(groupName)) {
          openFolders.delete(groupName);
          openFolders.add(nextName);
          saveOpenFolders();
        }
        saveGroups();
        renderSidebar();
        showToast(t("renamedToast", nextName));
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "my-yt-mini-btn";
      deleteBtn.title = t("deleteTooltip");
      deleteBtn.textContent = "🗑️";
      deleteBtn.addEventListener("click", e => {
        e.stopPropagation();
        if (!confirm(t("deleteConfirm", groupName))) return;
        delete userGroups[groupName];
        openFolders.delete(groupName);
        saveOpenFolders();
        saveGroups();
        renderSidebar();
        updateManageButtonBadge();
        showToast(t("deletedToast", groupName));
      });

      actionsPart.append(renameBtn, deleteBtn);
      title.append(leftPart, actionsPart);

      // Channel List Container
      const list = document.createElement("div");
      list.className = "my-yt-channel-list";

      if (filteredIds.length === 0) {
        const emptyFolderEl = document.createElement("div");
        emptyFolderEl.className = "my-yt-folder-empty";
        emptyFolderEl.textContent = t("emptyFolderHint");

        if (isDraggable) {
          emptyFolderEl.addEventListener("dragover", e => {
            if (!dragState || dragState.type !== "channel" || dragState.groupName === groupName) return;
            e.preventDefault();
            e.stopPropagation();
            title.classList.add("drag-over-folder");
          });
          emptyFolderEl.addEventListener("dragleave", () => {
            title.classList.remove("drag-over-folder");
          });
          emptyFolderEl.addEventListener("drop", e => {
            if (!dragState || dragState.type !== "channel" || dragState.groupName === groupName) return;
            e.preventDefault();
            e.stopPropagation();
            const { groupName: fromGroup, channelId } = dragState;
            dragState = null;
            clearDragClasses();

            userGroups[fromGroup] = userGroups[fromGroup].filter(cid => cid !== channelId);
            if (!userGroups[groupName].includes(channelId)) {
              userGroups[groupName].push(channelId);
            }
            saveGroups();
            renderSidebar();
            updateManageButtonBadge();
            showToast(t("movedToFolder", groupName));
          });
        }

        list.appendChild(emptyFolderEl);
      }

      filteredIds.forEach(id => {
        const { name, avatar } = getChannelCache(id);
        const link = document.createElement("a");
        link.className = `my-yt-channel-item${currentChannelId === id ? " active" : ""}`;
        link.dataset.channelId = id;
        link.href = `/channel/${id}`;
        link.title = name || id;

        // --- 2. Channel Drag-and-Drop Sorting Events ---
        if (isDraggable) {
          link.draggable = true;

          link.addEventListener("dragstart", e => {
            e.stopPropagation();
            dragState = { type: "channel", groupName, channelId: id };
            link.classList.add("dragging");
            e.dataTransfer.effectAllowed = "move";
          });

          link.addEventListener("dragend", () => {
            dragState = null;
            clearDragClasses();
          });

          link.addEventListener("dragover", e => {
            if (!dragState || dragState.type !== "channel") return;
            if (dragState.groupName === groupName && dragState.channelId === id) return;
            e.preventDefault();
            e.stopPropagation();
            const rect = link.getBoundingClientRect();
            const isTop = e.clientY < rect.top + rect.height / 2;
            link.classList.toggle("drag-over-top", isTop);
            link.classList.toggle("drag-over-bottom", !isTop);
          });

          link.addEventListener("dragleave", () => {
            link.classList.remove("drag-over-top", "drag-over-bottom");
          });

          link.addEventListener("drop", e => {
            if (!dragState || dragState.type !== "channel") return;
            if (dragState.groupName === groupName && dragState.channelId === id) return;
            e.preventDefault();
            e.stopPropagation();
            const isTop = link.classList.contains("drag-over-top");
            clearDragClasses();

            const { groupName: fromGroup, channelId: draggedId } = dragState;
            dragState = null;

            // Remove from source folder first
            userGroups[fromGroup] = userGroups[fromGroup].filter(cid => cid !== draggedId);

            // Insert before or after the target channel in destination folder
            const targetList = userGroups[groupName].filter(cid => cid !== draggedId);
            let insertIdx = targetList.indexOf(id);
            if (insertIdx === -1) insertIdx = targetList.length;
            else if (!isTop) insertIdx += 1;

            targetList.splice(insertIdx, 0, draggedId);
            userGroups[groupName] = targetList;

            saveGroups();
            renderSidebar();
            updateManageButtonBadge();
            if (fromGroup !== groupName) {
              showToast(t("movedToFolder", groupName));
            }
          });
        }

        const avatarWrap = document.createElement("span");
        avatarWrap.className = "my-yt-avatar-wrap";
        if (avatar) {
          const img = document.createElement("img");
          img.src = avatar;
          img.className = "my-yt-avatar";
          img.loading = "lazy";
          avatarWrap.appendChild(img);
        } else {
          avatarWrap.textContent = "•";
        }

        const nameSpan = document.createElement("span");
        nameSpan.className = "my-yt-ch-name";
        nameSpan.textContent = name || id;

        // Two-Step Channel Removal (`×` -> `✓` within 2.5s)
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "my-yt-ch-remove";
        removeBtn.title = t("removeChannelTooltip", groupName);
        removeBtn.textContent = "×";

        let confirmTimer = null;
        const resetConfirmState = () => {
          clearTimeout(confirmTimer);
          confirmTimer = null;
          removeBtn.classList.remove("confirming");
          removeBtn.textContent = "×";
          removeBtn.title = t("removeChannelTooltip", groupName);
        };

        removeBtn.addEventListener("click", e => {
          e.preventDefault();
          e.stopPropagation();

          if (!removeBtn.classList.contains("confirming")) {
            removeBtn.classList.add("confirming");
            removeBtn.textContent = "✓";
            removeBtn.title = t("confirmRemoveTooltip");
            confirmTimer = setTimeout(resetConfirmState, 2500);
            return;
          }

          clearTimeout(confirmTimer);
          const latestName = getChannelCache(id).name || name || id;
          userGroups[groupName] = userGroups[groupName].filter(cid => cid !== id);
          saveGroups();
          renderSidebar();
          updateManageButtonBadge();
          showToast(t("removedChannelToast", latestName, groupName));
        });

        link.append(avatarWrap, nameSpan, removeBtn);

        link.addEventListener("click", e => {
          if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
          e.preventDefault();
          navigateToChannel(id);
        });

        list.appendChild(link);
      });

      if (isOpen) {
        filteredIds.forEach(id => enqueueChannelFetch(id));
      }

      title.addEventListener("click", () => {
        const nowOpen = folder.classList.toggle("open");
        if (!keyword) {
          if (nowOpen) openFolders.add(groupName);
          else openFolders.delete(groupName);
          saveOpenFolders();
        }
        if (nowOpen) {
          filteredIds.forEach(id => enqueueChannelFetch(id));
        }
      });

      folder.append(title, list);
      wrapper.appendChild(folder);
    }

    if (wrapper.children.length === 0) {
      const empty = document.createElement("div");
      empty.className = "my-yt-empty";
      empty.textContent = keyword ? t("emptySearch") : t("emptyGroups");
      wrapper.appendChild(empty);
    }
  }

  // === 8. Accurate Channel Resolution on Watch & Channel Pages ===
  function isChannelPath(pathname) {
    return (
      pathname.startsWith("/@") ||
      pathname.startsWith("/channel/") ||
      pathname.startsWith("/c/") ||
      pathname.startsWith("/user/")
    );
  }

  function extractHandleKey(pathname) {
    const seg = decodeURIComponent(pathname).split("/").filter(Boolean)[0];
    return seg ? seg.toLowerCase() : null;
  }

  function getCurrentChannelInfoSync() {
    const path = window.location.pathname;
    let channelId = null;
    let channelName = null;
    let avatar = null;

    // Case A: Video Watch Page (/watch)
    if (path.startsWith("/watch")) {
      const currentVid = new URLSearchParams(window.location.search).get("v");
      const flexy = document.querySelector("ytd-watch-flexy");
      const details = flexy?.playerData?.videoDetails || flexy?.__data?.playerData?.videoDetails;

      if (details && (!currentVid || details.videoId === currentVid)) {
        channelId = details.channelId || null;
        channelName = details.author || null;
      }

      const ownerLink = document.querySelector(
        "ytd-watch-flexy #owner ytd-channel-name a, ytd-watch-flexy ytd-video-owner-renderer #channel-name a"
      );
      if (!channelId && ownerLink) {
        const browseId = ownerLink.data?.browseEndpoint?.browseId;
        const href = ownerLink.getAttribute("href") || "";
        if (browseId?.startsWith("UC")) {
          channelId = browseId;
        } else if (href.startsWith("/channel/UC")) {
          channelId = href.split("/")[2];
        } else if (href.startsWith("/@")) {
          const key = extractHandleKey(href);
          if (key && handleMap[key]) channelId = handleMap[key];
        }
      }
      if (!channelName && ownerLink) {
        channelName = ownerLink.textContent.trim();
      }
      avatar = document.querySelector("ytd-watch-flexy #owner #avatar img")?.src || null;
    }
    // Case B: Channel Page (/@handle or /channel/UC...)
    else if (isChannelPath(path)) {
      if (path.startsWith("/channel/UC")) {
        channelId = path.split("/")[2];
      }

      const handleKey = path.startsWith("/@") ? extractHandleKey(path) : null;
      if (!channelId && handleKey && handleMap[handleKey]) {
        channelId = handleMap[handleKey];
      }

      const activeBrowse = document.querySelector("ytd-browse:not([hidden])");
      const meta =
        activeBrowse?.data?.metadata?.channelMetadataRenderer ||
        activeBrowse?.__data?.data?.metadata?.channelMetadataRenderer;

      const visibleTitle = activeBrowse
        ?.querySelector("yt-page-header-view-model h1, #channel-header #text.ytd-channel-name")
        ?.textContent?.trim();

      if (meta?.externalId) {
        let vanityMatch = false;
        if (meta.vanityChannelUrl) {
          try {
            const vPath = decodeURIComponent(new URL(meta.vanityChannelUrl).pathname).toLowerCase();
            vanityMatch = decodeURIComponent(path).toLowerCase().startsWith(vPath);
          } catch {}
        }

        const titleMatch = visibleTitle && meta.title && visibleTitle === meta.title.trim();

        if (channelId === meta.externalId || vanityMatch || titleMatch) {
          channelId = meta.externalId;
          channelName = meta.title || visibleTitle || null;
          avatar = meta.avatar?.thumbnails?.[0]?.url || null;
          if (handleKey && channelId) {
            handleMap[handleKey] = channelId;
            saveHandles();
          }
        }
      }

      if (!channelName && visibleTitle) {
        channelName = visibleTitle;
      }
      if (!avatar && activeBrowse) {
        avatar =
          activeBrowse.querySelector("yt-page-header-view-model img, #channel-header #avatar img")?.src ||
          null;
      }
    }

    if (channelId && !channelName) {
      channelName = getChannelCache(channelId).name;
    }
    if (avatar) avatar = avatar.replace(/=s\d+/, "=s48");

    return { channelId, channelName, avatar };
  }

  // Fallback async fetch to resolve `/@handle` -> `UC...` channel ID when YouTube DOM data isn't ready yet
  let resolvingUrl = null;
  async function resolveCurrentChannelInfo() {
    const info = getCurrentChannelInfoSync();
    if (info.channelId) return info;

    let targetHref = null;
    if (window.location.pathname.startsWith("/watch")) {
      targetHref = document
        .querySelector("ytd-watch-flexy #owner ytd-channel-name a, ytd-watch-flexy #owner #channel-name a")
        ?.getAttribute("href");
    } else if (isChannelPath(window.location.pathname)) {
      targetHref = window.location.pathname;
    }

    if (targetHref) {
      try {
        const res = await fetch(targetHref);
        if (res.ok) {
          const html = await res.text();
          const idMatch =
            html.match(/"externalId":"(UC[\w-]+)"/) || html.match(/channel\/(UC[\w-]+)/);
          const nameMatch = html.match(/<meta property="og:title" content="(.*?)">/);
          const imgMatch = html.match(/<meta property="og:image" content="(.*?)">/);

          if (idMatch?.[1]) {
            info.channelId = idMatch[1];
            if (targetHref.startsWith("/@")) {
              const key = extractHandleKey(targetHref);
              if (key) {
                handleMap[key] = info.channelId;
                saveHandles();
              }
            }
          }
          if (!info.channelName && nameMatch?.[1]) info.channelName = decodeHTML(nameMatch[1]);
          if (!info.avatar && imgMatch?.[1]) info.avatar = imgMatch[1].replace(/=s\d+/, "=s48");
        }
      } catch {}
    }
    return info;
  }

  // Preload channel ID in the background so the "Grouped (N)" button badge updates immediately
  async function autoPreloadCurrentChannel() {
    const path = window.location.pathname;
    if (!path.startsWith("/watch") && !isChannelPath(path)) return;
    if (getCurrentChannelInfoSync().channelId) {
      updateManageButtonBadge();
      return;
    }
    const currentUrl = location.href;
    if (resolvingUrl === currentUrl) return;
    resolvingUrl = currentUrl;

    const info = await resolveCurrentChannelInfo();
    if (info.channelId) {
      setChannelCache(info.channelId, info.channelName, info.avatar);
      updateManageButtonBadge();
      renderSidebar();
    }
  }

  // === 9. "📁 Group" Button & Floating Checkbox Dropdown on Watch/Channel Pages ===
  function getGlobalMenu() {
    let menu = document.getElementById("my-yt-manage-menu");
    if (!menu) {
      menu = document.createElement("div");
      menu.id = "my-yt-manage-menu";
      document.body.appendChild(menu);
    }
    return menu;
  }

  function closeGlobalMenu() {
    document.getElementById("my-yt-manage-menu")?.classList.remove("show");
  }

  function getBelongingGroups(channelId) {
    if (!channelId) return [];
    return Object.keys(userGroups).filter(g => userGroups[g].includes(channelId));
  }

  function updateManageButtonBadge() {
    const btn = document.getElementById("my-yt-manage-btn");
    if (!btn) return;

    const { channelId } = getCurrentChannelInfoSync();
    const matched = getBelongingGroups(channelId);
    if (matched.length > 0) {
      btn.textContent = t("btnGrouped", matched.length);
      btn.classList.add("has-group");
      btn.title = t("btnGroupedTitle", matched);
    } else {
      btn.textContent = t("btnGroup");
      btn.classList.remove("has-group");
      btn.title = t("btnGroupTitle");
    }
  }

  function renderDropdownMenu(menu, channelId, channelName) {
    menu.replaceChildren();

    const titleDiv = document.createElement("div");
    titleDiv.className = "my-yt-menu-header";
    titleDiv.textContent = channelName || channelId;
    menu.appendChild(titleDiv);

    const listWrap = document.createElement("div");
    listWrap.className = "my-yt-menu-list";

    Object.keys(userGroups).forEach(groupName => {
      const item = document.createElement("div");
      item.className = "my-yt-menu-item";
      const isMember = userGroups[groupName].includes(channelId);

      const checkSpan = document.createElement("span");
      checkSpan.className = "my-yt-check";
      checkSpan.textContent = isMember ? "✓" : "";

      const nameSpan = document.createElement("span");
      nameSpan.className = "my-yt-menu-item-name";
      nameSpan.textContent = groupName;

      item.append(checkSpan, nameSpan);

      item.addEventListener("click", ev => {
        ev.stopPropagation();
        const idx = userGroups[groupName].indexOf(channelId);
        if (idx > -1) {
          userGroups[groupName].splice(idx, 1);
          checkSpan.textContent = "";
        } else {
          userGroups[groupName].push(channelId);
          checkSpan.textContent = "✓";
        }
        saveGroups();
        renderSidebar();
        updateManageButtonBadge();
      });

      listWrap.appendChild(item);
    });

    menu.appendChild(listWrap);

    // Inline "Add Folder" Form inside Dropdown Footer
    const addForm = document.createElement("div");
    addForm.className = "my-yt-menu-add-form";
    addForm.addEventListener("click", e => e.stopPropagation());

    const addInput = document.createElement("input");
    addInput.type = "text";
    addInput.className = "my-yt-menu-add-input";
    addInput.placeholder = t("addInputPlaceholder");
    stopYouTubeHotkeys(addInput);

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "my-yt-menu-add-btn";
    addBtn.textContent = t("addBtn");

    const submitNewGroup = () => {
      const newGroup = addInput.value.trim();
      if (!newGroup) return;
      if (Object.prototype.hasOwnProperty.call(userGroups, newGroup)) {
        if (!userGroups[newGroup].includes(channelId)) {
          userGroups[newGroup].push(channelId);
        }
        showToast(t("addedToExisting", newGroup));
      } else {
        userGroups[newGroup] = [channelId];
        openFolders.add(newGroup);
        saveOpenFolders();
        showToast(t("createdAndAdded", newGroup));
      }
      saveGroups();
      renderSidebar();
      updateManageButtonBadge();
      renderDropdownMenu(menu, channelId, channelName);
    };

    addBtn.addEventListener("click", submitNewGroup);
    addInput.addEventListener("keydown", e => {
      if (e.key === "Enter") submitNewGroup();
    });

    addForm.append(addInput, addBtn);
    menu.appendChild(addForm);
  }

  function injectChannelManager() {
    const path = window.location.pathname;
    const isChannel = isChannelPath(path);
    const isWatch = path.startsWith("/watch");

    if (!isChannel && !isWatch) return;

    const existingWrap = document.getElementById("my-yt-manage-wrap");
    if (existingWrap) {
      // Remove stale button if YouTube SPA hid its parent view container
      const inHiddenContainer =
        existingWrap.closest("[hidden]") ||
        (isWatch && !existingWrap.closest("ytd-watch-flexy")) ||
        (isChannel && existingWrap.closest("ytd-watch-flexy"));

      if (inHiddenContainer) {
        existingWrap.remove();
      } else {
        updateManageButtonBadge();
        return;
      }
    }

    let actionBar = null;
    if (isChannel) {
      const activeBrowse = document.querySelector("ytd-browse:not([hidden])") || document;
      actionBar = activeBrowse.querySelector(
        "yt-flexible-actions-view-model, #inner-header-container #buttons, #channel-header #buttons"
      );
    } else if (isWatch) {
      actionBar = document.querySelector(
        "ytd-watch-flexy #owner #subscribe-button, ytd-watch-flexy ytd-watch-metadata #owner"
      );
    }

    if (!actionBar) return;

    const wrap = document.createElement("div");
    wrap.id = "my-yt-manage-wrap";

    const btn = document.createElement("button");
    btn.id = "my-yt-manage-btn";
    btn.type = "button";
    btn.textContent = t("btnGroup");

    btn.addEventListener("click", async e => {
      e.stopPropagation();
      const menu = getGlobalMenu();

      if (menu.classList.contains("show")) {
        closeGlobalMenu();
        return;
      }

      const prevText = btn.textContent;
      btn.textContent = t("btnLoading");
      const { channelId, channelName, avatar } = await resolveCurrentChannelInfo();
      btn.textContent = prevText;

      if (!channelId) {
        showToast(t("channelIdError"));
        return;
      }

      if (channelName || avatar) {
        setChannelCache(channelId, channelName, avatar);
        updateChannelDOM(channelId);
      }

      updateManageButtonBadge();
      renderDropdownMenu(menu, channelId, channelName);

      // Position menu using viewport coordinates so parent overflow:hidden never clips it
      const rect = btn.getBoundingClientRect();
      const maxLeft = Math.max(8, window.innerWidth - 245);
      menu.style.top = `${rect.bottom + window.scrollY + 6}px`;
      menu.style.left = `${Math.min(rect.left + window.scrollX, maxLeft)}px`;
      menu.classList.add("show");
    });

    wrap.appendChild(btn);

    if (isWatch && actionBar.id === "subscribe-button" && actionBar.parentElement) {
      actionBar.parentElement.insertBefore(wrap, actionBar.nextSibling);
    } else {
      actionBar.appendChild(wrap);
    }

    updateManageButtonBadge();
    autoPreloadCurrentChannel();
  }

  // === 10. Global Listeners & SPA Lifecycle Polling ===
  document.addEventListener("click", e => {
    const menu = document.getElementById("my-yt-manage-menu");
    const wrap = document.getElementById("my-yt-manage-wrap");
    if (menu?.classList.contains("show")) {
      if (!menu.contains(e.target) && (!wrap || !wrap.contains(e.target))) {
        closeGlobalMenu();
      }
    }
    // Render sidebar immediately when opening the hamburger guide drawer on watch pages
    if (e.target.closest?.("#guide-button")) {
      setTimeout(safeTick, 80);
      setTimeout(safeTick, 300);
    }
  });

  function onNavigate() {
    closeGlobalMenu();
    document.getElementById("my-yt-manage-wrap")?.remove();
    setTimeout(() => {
      safeTick();
      autoPreloadCurrentChannel();
      if (document.getElementById("my-yt-groups")) {
        renderSidebar();
      }
    }, 200);
  }

  window.addEventListener("yt-navigate-finish", onNavigate);

  let lastUrl = location.href;
  function safeTick() {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      closeGlobalMenu();
      document.getElementById("my-yt-manage-wrap")?.remove();
      autoPreloadCurrentChannel();
    }
    try {
      if (!document.getElementById("my-yt-groups")) {
        renderSidebar();
      }
    } catch (err) {
      console.error("[My YouTube Groups] Sidebar render error:", err);
    }
    try {
      injectChannelManager();
    } catch (err) {
      console.error("[My YouTube Groups] Channel button injection error:", err);
    }
  }

  safeTick();
  setInterval(safeTick, 1000);
})();
