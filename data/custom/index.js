/* =========================================================
   01. Sun-Panel V2 · 分组内容居中（账号共享）
   ---------------------------------------------------------
   V2 实际首页 DOM：
     .item-list#item-group-{onlyName}
       .group-title
       .icon-small-box / .icon-info-box

   持久化方式：将不可见标记保存在分组 icon 字段。
   当前 V2 分组编辑接口的服务端更新字段包含 Icon、Title、CardStyle、OnlyName，
   但不更新 Description；分组管理界面也没有 Description 输入项。
   Icon 字段在当前 V2 的首页及分组管理界面不显示动态图标，因此用它承载不可见状态。
   该字段会随服务端分组列表公开返回，访客可读取并应用相同设置。
   ========================================================= */
(() => {
    'use strict';

    if (window.__spSharedCenterIndexV2) return;
    window.__spSharedCenterIndexV2 = true;

    const GROUP_LIST_API = '/api/panel/itemIconGroup/getList';
    const ICON_MARKER = '\u2063\u200B\u2060';
    const CONTROL_ROW_CLASS = 'sp-center-control-row';
    const SWITCH_CLASS = 'sp-switch';
    const ROOT_SELECTOR = '.item-list[id^="item-group-"]';
    const GRID_SELECTOR = '.icon-small-box, .icon-info-box';
    const CACHE_KEY = 'sp:center-group-icon-flags:v1';

    let groupMetadata = null;
    let requestPending = false;
    let requestQueued = false;
    let metadataRetryCount = 0;
    let frame = 0;
    let resizeObserver = null;
    const observed = new WeakSet();

    window.__SP_CENTER_STATUS__ = 'initializing';


    /* 01.1 元数据标记工具 */
    function isEnabledIcon(icon) {
        return typeof icon === 'string' && icon.includes(ICON_MARKER);
    }

    function stripIconMarker(icon) {
        return String(icon || '').split(ICON_MARKER).join('');
    }

    function parseGroupList(payload) {
        const list = payload?.data?.list ?? payload?.data?.groups ?? payload?.list ??
            (Array.isArray(payload?.data) ? payload.data : null);
        if (!Array.isArray(list)) {
            throw new Error('分组列表接口未返回 data.list');
        }
        return list;
    }

    function normalizeGroupList(list) {
        return list.map(group => ({
            id: String(group.id ?? ''),
            title: String(group.title ?? ''),
            onlyName: String(group.onlyName ?? ''),
            enabled: isEnabledIcon(group.icon)
        }));
    }

    function saveCache(groups) {
        try {
            localStorage.setItem(CACHE_KEY, JSON.stringify(groups));
        } catch { /* 缓存不可用不影响服务端配置 */ }
    }

    function readCache() {
        try {
            const groups = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
            return Array.isArray(groups) ? groups : null;
        } catch {
            return null;
        }
    }


    /* 01.2 查询服务端分组列表
       /panel/itemIconGroup/getList 是 V2 首页实际使用的分组列表接口，公开访问模式可读取。 */
    async function fetchGroupMetadata(force = false) {
        if (requestPending) {
            if (force) requestQueued = true;
            return;
        }
        if (!force && groupMetadata) return;

        requestPending = true;
        requestQueued = false;

        const headers = { 'Content-Type': 'application/json' };
        try {
            const saved = JSON.parse(localStorage.getItem('AUTH_TOKEN') || 'null');
            const token = saved?.data?.token;
            if (token) headers.token = token;
        } catch { /* 公开访客不一定有登录令牌 */ }

        try {
            async function requestList(requestHeaders) {
                const response = await fetch(GROUP_LIST_API, {
                    method: 'POST',
                    headers: requestHeaders,
                    credentials: 'same-origin',
                    cache: 'no-store',
                    body: '{}'
                });
                if (!response.ok) throw new Error(`HTTP ${response.status}`);

                const payload = await response.json();
                if (payload?.code !== 0) {
                    throw new Error(payload?.msg || '分组接口返回失败');
                }
                return parseGroupList(payload);
            }

            let list;
            try {
                list = await requestList(headers);
            } catch (tokenError) {
                // 访客浏览器可能残留失效 token；去掉 token 后再尝试公开账号访问模式。
                if (!headers.token) throw tokenError;
                list = await requestList({ 'Content-Type': 'application/json' });
            }

            const normalized = normalizeGroupList(list);
            groupMetadata = normalized;
            metadataRetryCount = 0;
            saveCache(normalized);
            applyAllGroups();
            syncAllControls();
            document.documentElement.classList.remove('sp-center-pending');
            window.__SP_CENTER_STATUS__ = 'server-synced';
        } catch (error) {
            window.__SP_CENTER_STATUS__ = 'server-read-failed';
            console.warn('[Sun-Panel] 分组居中状态读取失败：', error);
            document.documentElement.classList.remove('sp-center-pending');
            if (!groupMetadata && metadataRetryCount < 3) {
                metadataRetryCount += 1;
                window.setTimeout(() => fetchGroupMetadata(true), metadataRetryCount * 1800);
            }
        } finally {
            requestPending = false;
            if (requestQueued) {
                requestQueued = false;
                window.setTimeout(() => fetchGroupMetadata(true), 180);
            }
        }
    }


    /* 01.3 分组编辑表单识别：真实字段是 title + onlyName，无 description 字段 */
    function itemLabel(item) {
        const label = item?.querySelector('.n-form-item-label__text');
        return (label?.textContent || '').replace(/\s+/g, ' ').trim();
    }

    function textInput(item) {
        return item?.querySelector('input[type="text"], input:not([type])') || null;
    }

    function findGroupEditor(form) {
        if (!form.querySelector('ndivider, n-divider, .n-divider')) return null;

        const items = [...form.querySelectorAll('.n-form-item:not(.' + CONTROL_ROW_CLASS + ')')];
        if (items.length < 3) return null;

        const onlyNameItem = items.find(item =>
            /唯一标识|Only Name|Unique Identifier|一意の識別子|고유 식별자/i.test(itemLabel(item))
        );
        if (!onlyNameItem) return null;

        const candidates = items.filter(item => item !== onlyNameItem && !!textInput(item));
        const titleItemByLabel = candidates.find(item =>
            /分组名称|群組名稱|Group Name|Group title|グループ名|그룹 이름/i.test(itemLabel(item))
        );
        const titleItem = titleItemByLabel || candidates[0] || null;
        const titleInput = textInput(titleItem);
        const onlyNameInput = textInput(onlyNameItem);
        if (!titleInput) return null;

        return { items, titleItem, titleInput, onlyNameItem, onlyNameInput };
    }

    function findMatchingMetadata(info) {
        if (!Array.isArray(groupMetadata)) return null;
        const onlyName = String(info.onlyNameInput?.value || '').trim();
        const title = String(info.titleInput?.value || '').trim();

        if (onlyName) {
            const exact = groupMetadata.find(group => group.onlyName === onlyName);
            if (exact) return exact;
        }

        const matches = groupMetadata.filter(group => group.title === title && title);
        return matches.length === 1 ? matches[0] : null;
    }


    /* 01.4 同步管理窗口开关 */
    function syncControl(form) {
        const row = form.querySelector('.' + CONTROL_ROW_CLASS);
        const toggle = row?.querySelector('.' + SWITCH_CLASS);
        const note = row?.querySelector('.sp-center-note');
        if (!row || !toggle) return;

        const info = findGroupEditor(form);
        if (!info) return;

        let enabled;
        if (form.dataset.spCenterTouched === '1') {
            enabled = form.dataset.spCenterEnabled === '1';
        } else {
            const metadata = findMatchingMetadata(info);
            enabled = !!metadata?.enabled;
            form.dataset.spCenterEnabled = enabled ? '1' : '0';
            form.dataset.spCenterMetadataReady = groupMetadata ? '1' : '0';
        }

        const hasIdentity = !!String(info.onlyNameInput?.value || '').trim();
        toggle.setAttribute('aria-checked', enabled ? 'true' : 'false');
        toggle.setAttribute('aria-disabled', hasIdentity ? 'false' : 'true');
        toggle.disabled = !hasIdentity;
        toggle.classList.toggle(SWITCH_CLASS + '--disabled', !hasIdentity);

        if (note) {
            note.textContent = !hasIdentity
                ? '请先填写分组唯一标识'
                : groupMetadata
                    ? '保存分组后生效，所有访问者共享此设置'
                    : '正在读取分组设置；保存后所有访问者共享';
        }
    }

    function syncAllControls() {
        document.querySelectorAll('.n-form').forEach(form => {
            if (form.querySelector('.' + CONTROL_ROW_CLASS)) {
                if (form.dataset.spCenterTouched !== '1') {
                    delete form.dataset.spCenterMetadataReady;
                }
                syncControl(form);
            }
        });
    }


    /* 01.5 注入分组开关 */
    function injectControls() {
        document.querySelectorAll('.n-form').forEach(form => {
            const info = findGroupEditor(form);
            if (!info) return;

            let row = form.querySelector('.' + CONTROL_ROW_CLASS);
            if (!row) {
                // 克隆唯一标识行仅借用 Naive UI 排版，不保留输入控件。
                row = info.onlyNameItem.cloneNode(true);
                row.classList.add(CONTROL_ROW_CLASS);
                row.removeAttribute('path');
                row.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
                row.querySelectorAll('[for]').forEach(node => node.removeAttribute('for'));

                const label = row.querySelector('.n-form-item-label');
                if (label) {
                    label.innerHTML = '';
                    const text = document.createElement('span');
                    text.className = 'n-form-item-label__text';
                    text.textContent = '内容居中';
                    label.appendChild(text);
                }

                const blank = row.querySelector('.n-form-item-blank');
                if (!blank) return;
                blank.innerHTML = '';

                const toggle = document.createElement('button');
                toggle.type = 'button';
                toggle.className = SWITCH_CLASS;
                toggle.setAttribute('role', 'switch');
                toggle.setAttribute('aria-label', '所有访问者共享的分组内容居中');
                toggle.setAttribute('aria-checked', 'false');
                toggle.setAttribute('aria-disabled', 'true');
                toggle.disabled = true;

                const rail = document.createElement('span');
                rail.className = SWITCH_CLASS + '__rail';
                const knob = document.createElement('span');
                knob.className = SWITCH_CLASS + '__button';
                rail.appendChild(knob);
                toggle.appendChild(rail);

                const note = document.createElement('div');
                note.className = 'sp-center-note';
                blank.append(toggle, note);

                toggle.addEventListener('click', event => {
                    event.preventDefault();
                    event.stopPropagation();
                    const currentInfo = findGroupEditor(form);
                    if (!currentInfo || !String(currentInfo.onlyNameInput?.value || '').trim()) return;

                    const next = form.dataset.spCenterEnabled !== '1';
                    form.dataset.spCenterEnabled = next ? '1' : '0';
                    form.dataset.spCenterTouched = '1';
                    syncControl(form);
                });

                info.onlyNameItem.parentNode.insertBefore(row, info.onlyNameItem);
            }

            if (!form.dataset.spCenterListeners) {
                form.dataset.spCenterListeners = '1';
                form.addEventListener('input', () => {
                    if (form.dataset.spCenterTouched !== '1') syncControl(form);
                });
                form.addEventListener('change', () => {
                    if (form.dataset.spCenterTouched !== '1') syncControl(form);
                });
            }

            syncControl(form);
        });
    }


    /* 01.6 在原生 Axios/XHR 保存请求中写入 Icon 状态标记
       当前 V2 的分组保存请求是 /panel/itemIconGroup/edit；后端更新字段包含 Icon。
       通过 XHR 层只改当前分组请求的 icon 字段，不接触认证令牌。 */
    function installSaveInterceptor() {
        const proto = XMLHttpRequest.prototype;
        if (proto.__spCenterSaveHook) return;

        const originalOpen = proto.open;
        const originalSend = proto.send;

        proto.open = function (method, url, ...args) {
            this.__spCenterRequestUrl = String(url || '');
            return originalOpen.call(this, method, url, ...args);
        };

        proto.send = function (body) {
            const url = this.__spCenterRequestUrl || '';
            if (url.includes('/panel/itemIconGroup/edit') && typeof body === 'string') {
                try {
                    const form = [...document.querySelectorAll('.n-form')]
                        .find(candidate => candidate.dataset.spCenterTouched === '1' && findGroupEditor(candidate));

                    if (form) {
                        const payload = JSON.parse(body);
                        const enabled = form.dataset.spCenterEnabled === '1';
                        const icon = String(payload.icon || '');
                        const cleanIcon = stripIconMarker(icon);
                        payload.icon = enabled ? cleanIcon + ICON_MARKER : cleanIcon;
                        body = JSON.stringify(payload);

                        this.addEventListener('loadend', () => {
                            let savedOk = this.status >= 200 && this.status < 300;
                            try {
                                const result = JSON.parse(this.responseText || '{}');
                                if (typeof result.code === 'number') savedOk = savedOk && result.code === 0;
                            } catch { /* 某些代理不返回 JSON 时按 HTTP 状态处理 */ }
                            if (savedOk) {
                                window.setTimeout(() => {
                                    delete form.dataset.spCenterTouched;
                                    delete form.dataset.spCenterMetadataReady;
                                    fetchGroupMetadata(true).finally(() => syncControl(form));
                                }, 500);
                            }
                        }, { once: true });
                    }
                } catch (error) {
                    console.warn('[Sun-Panel] 无法写入分组居中标记：', error);
                }
            }
            return originalSend.call(this, body);
        };

        Object.defineProperty(proto, '__spCenterSaveHook', {
            value: true,
            configurable: false,
            enumerable: false,
            writable: false
        });
    }


    /* 01.7 匹配首页分组 */
    function getGroupRoots() {
        return [...document.querySelectorAll(ROOT_SELECTOR)];
    }

    function groupOnlyName(root) {
        // V2 首页 id 由 itemGroup.onlyName 生成，比动态 class 匹配更可靠。
        const rootId = root.getAttribute('id') || '';
        if (rootId.startsWith('item-group-')) {
            return rootId.slice('item-group-'.length);
        }
        const className = [...root.classList].find(name =>
            name.startsWith('item-group-') && !name.startsWith('item-group-index-')
        );
        return className ? className.slice('item-group-'.length) : '';
    }

    function matchMetadata(root) {
        if (!Array.isArray(groupMetadata)) return null;
        const onlyName = groupOnlyName(root);
        if (onlyName) {
            const exact = groupMetadata.find(group => group.onlyName === onlyName);
            if (exact) return exact;
        }
        const title = (root.querySelector('.group-title')?.textContent || '').replace(/\s+/g, ' ').trim();
        const matches = groupMetadata.filter(group => group.title === title && title);
        return matches.length === 1 ? matches[0] : null;
    }


    /* 01.8 清除网格偏移 */
    function clearGrid(grid) {
        grid.classList.remove('sp-center');
        grid.querySelectorAll(':scope > [data-sp-center-offset]').forEach(item => {
            item.removeAttribute('data-sp-center-offset');
            item.style.removeProperty('--sp-center-dx');
        });
    }


    /* 01.9 按 V2 实际 Grid 容器逐行居中 */
    function centerGrid(grid) {
        if (grid.closest('.item-list')?.classList.contains('border')) {
            clearGrid(grid); // 原生拖拽排序期间不移动项目。
            return;
        }

        const children = [...grid.children].filter(element => {
            const rect = element.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0 && getComputedStyle(element).display !== 'none';
        });
        if (!children.length || !grid.getClientRects().length) return;

        // 先撤销旧偏移，避免位置累计。
        children.forEach(element => {
            element.removeAttribute('data-sp-center-offset');
            element.style.removeProperty('--sp-center-dx');
        });

        const gridRect = grid.getBoundingClientRect();
        const style = getComputedStyle(grid);
        const paddingLeft = parseFloat(style.paddingLeft) || 0;
        const paddingRight = parseFloat(style.paddingRight) || 0;
        const availableWidth = gridRect.width - paddingLeft - paddingRight;
        if (!(availableWidth > 0)) return;

        const rows = [];
        children.forEach(element => {
            const rect = element.getBoundingClientRect();
            const top = rect.top;
            let row = rows.find(candidate => Math.abs(candidate.top - top) <= 2.5);
            if (!row) {
                row = { top, items: [] };
                rows.push(row);
            }
            row.items.push({
                element,
                left: rect.left - gridRect.left - paddingLeft,
                right: rect.right - gridRect.left - paddingLeft
            });
        });

        rows.forEach(row => {
            const minLeft = Math.min(...row.items.map(item => item.left));
            const maxRight = Math.max(...row.items.map(item => item.right));
            const rowWidth = maxRight - minLeft;
            if (rowWidth >= availableWidth - 2) return;

            const dx = Math.round(((availableWidth - rowWidth) / 2 - minLeft) * 100) / 100;
            if (Math.abs(dx) < 0.5) return;

            row.items.forEach(item => {
                item.element.setAttribute('data-sp-center-offset', '');
                item.element.style.setProperty('--sp-center-dx', dx + 'px');
            });
        });

        grid.classList.add('sp-center');
    }


    /* 01.10 应用全部分组 */
    function applyAllGroups() {
        const roots = getGroupRoots();
        roots.forEach(root => {
            const group = matchMetadata(root);
            const enabled = !!group?.enabled;
            root.querySelectorAll(GRID_SELECTOR).forEach(grid => {
                if (enabled) centerGrid(grid);
                else clearGrid(grid);
            });
        });
        return roots;
    }


    /* 01.11 观察网格变化 */
    function observeSizes() {
        if (!resizeObserver) return;
        document.querySelectorAll(ROOT_SELECTOR + ' ' + GRID_SELECTOR).forEach(grid => {
            if (!observed.has(grid)) {
                observed.add(grid);
                try { resizeObserver.observe(grid); } catch { /* 忽略已卸载节点 */ }
            }
            [...grid.children].forEach(child => {
                if (observed.has(child)) return;
                observed.add(child);
                try { resizeObserver.observe(child); } catch { /* 忽略已卸载节点 */ }
            });
        });
    }


    /* 01.12 更新调度 */
    function schedule() {
        if (frame) return;
        frame = requestAnimationFrame(() => {
            frame = 0;
            const roots = applyAllGroups();
            observeSizes();
            injectControls();
            if (Array.isArray(groupMetadata)) document.documentElement.classList.remove('sp-center-pending');
        });
    }


    /* 01.13 启动 */
    function boot() {
        document.documentElement.classList.add('sp-center-pending');

        const cached = readCache();
        if (cached) {
            groupMetadata = cached;
        }

        if ('ResizeObserver' in window) {
            resizeObserver = new ResizeObserver(schedule);
            observeSizes();
        }

        const mutationObserver = new MutationObserver(records => {
            const meaningful = records.some(record => {
                if (record.type === 'childList') return true;
                return record.target instanceof Element && record.target.matches(ROOT_SELECTOR);
            });
            if (meaningful) schedule();
        });
        mutationObserver.observe(document.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['class']
        });

        installSaveInterceptor();
        injectControls();
        schedule();
        fetchGroupMetadata(true);

        window.addEventListener('resize', schedule, { passive: true });
        window.addEventListener('pageshow', () => fetchGroupMetadata(true));
        window.addEventListener('sp:group-toggle', schedule);
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) fetchGroupMetadata(true);
        });
        if (document.fonts?.ready) document.fonts.ready.then(schedule).catch(() => {});
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot, { once: true });
    } else {
        boot();
    }


    /* 01.14 诊断 */
    window.__SP_CENTER_DIAG__ = () => {
        const roots = getGroupRoots();
        const enabled = roots.filter(root => !!matchMetadata(root)?.enabled);
        return {
            status: window.__SP_CENTER_STATUS__ || 'initializing',
            serverGroupListLoaded: Array.isArray(groupMetadata),
            v2GroupRoots: roots.length,
            enabledGroups: enabled.map(root => {
                const meta = matchMetadata(root);
                return meta?.onlyName || meta?.title || root.id;
            }),
            centeredGrids: document.querySelectorAll(GRID_SELECTOR + '.sp-center').length,
            centeredItems: document.querySelectorAll('[data-sp-center-offset]').length,
            settingStorage: 'server-side group icon metadata'
        };
    };
})();


/* =========================================================
   02. 登录页：主页背景同步 + 液态玻璃布局
   ========================================================= */
(() => {
    'use strict';

    if (window.__spLoginGlassV4) return;
    window.__spLoginGlassV4 = true;

    const CONFIG_ENDPOINT = '/api/panel/userConfig/get';
    const BACKGROUND_CACHE_KEY = 'sp:login-home-background:v1';

    let requestPending = false;
    let lastRequestAt = 0;
    let retryCount = 0;
    let retryTimer = null;
    let updateFrame = 0;
    let loginModeStarted = false;
    let currentBackgroundValue = 'none';
    let loginSyncInterval = null;
    let lastConfigStatus = 'not-requested';
    let lastConfigError = null;

    window.__spLoginDiagnosticState = {
        requestStatus: lastConfigStatus,
        requestError: lastConfigError,
        backgroundLayerFound: false,
        backgroundImageApplied: false,
        fallbackActive: false
    };

    function isLoginPage() {
        const path = window.location.pathname.replace(/\/+$/, '') || '/';
        return path === '/login' || !!document.querySelector('.login-container');
    }

    function setImportantStyle(element, property, value) {
        if (!element) return;
        if (
            element.style.getPropertyValue(property) !== value ||
            element.style.getPropertyPriority(property) !== 'important'
        ) {
            element.style.setProperty(property, value, 'important');
        }
    }

    function findLoginBackgroundLayer() {
        const app = document.querySelector('#app');
        const login = app?.querySelector('.login-container');
        const previous = login?.previousElementSibling;
        if (previous?.classList?.contains('background')) return previous;
        if (!app) return null;
        return app.querySelector(':scope > .background') || app.querySelector('.background');
    }

    function paintLoginBackground() {
        if (!isLoginPage()) return;
        const root = document.documentElement;
        const layer = findLoginBackgroundLayer();
        const state = window.__spLoginDiagnosticState;

        state.backgroundLayerFound = !!layer;
        state.backgroundImageApplied = currentBackgroundValue !== 'none';

        if (layer) {
            setImportantStyle(layer, 'background-image', currentBackgroundValue);
            setImportantStyle(layer, 'background-size', 'cover');
            setImportantStyle(layer, 'background-position', 'center center');
            setImportantStyle(layer, 'background-repeat', 'no-repeat');
            root.classList.remove('sp-login-bg-fallback');
        } else {
            root.classList.add('sp-login-bg-fallback');
        }
        state.fallbackActive = root.classList.contains('sp-login-bg-fallback');
    }

    function applyHomeBackground(source, saveCache = true) {
        if (typeof source !== 'string') return false;
        const trimmed = source.trim();
        let cssValue = 'none';

        if (trimmed) {
            try {
                const url = new URL(trimmed, window.location.origin);
                const allowed = url.protocol === 'https:' || url.protocol === 'http:' ||
                    (url.protocol === 'data:' && /^data:image\//i.test(trimmed));
                if (!allowed) return false;
                cssValue = `url(${JSON.stringify(url.href)})`;
            } catch {
                return false;
            }
        }

        currentBackgroundValue = cssValue;
        document.documentElement.style.setProperty('--sp-login-home-background', cssValue);
        document.documentElement.setAttribute('data-sp-login-home-background', '');
        paintLoginBackground();

        if (saveCache) {
            try { localStorage.setItem(BACKGROUND_CACHE_KEY, trimmed); } catch { /* 缓存不可用 */ }
        }
        return true;
    }

    function loadCachedHomeBackground() {
        try {
            const cached = localStorage.getItem(BACKGROUND_CACHE_KEY);
            if (typeof cached === 'string') applyHomeBackground(cached, false);
        } catch { /* 浏览器禁用本地存储 */ }
    }

    async function syncHomeConfig(force = false) {
        if (!isLoginPage() || document.hidden || requestPending) return;
        if (!force && Date.now() - lastRequestAt < 10000) return;

        lastRequestAt = Date.now();
        requestPending = true;
        let succeeded = false;
        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 9000);

        try {
            const response = await fetch(CONFIG_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: '{}',
                credentials: 'omit',
                cache: 'no-store',
                signal: controller.signal
            });
            lastConfigStatus = String(response.status);
            window.__spLoginDiagnosticState.requestStatus = lastConfigStatus;
            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            const result = await response.json();
            const panel = result?.data?.panel;
            if (Number(result?.code) !== 0 || !panel) {
                throw new Error('公开主页配置数据格式不符合预期');
            }

            if (typeof panel.backgroundImageSrc === 'string') {
                applyHomeBackground(panel.backgroundImageSrc, true);
            }

            succeeded = true;
            lastConfigError = null;
            window.__spLoginDiagnosticState.requestError = null;
            retryCount = 0;
            paintLoginBackground();
        } catch (error) {
            lastConfigError = error?.message || String(error);
            window.__spLoginDiagnosticState.requestError = lastConfigError;
            if (error?.name !== 'AbortError') {
                console.warn('[Sun-Panel] 主页背景同步失败，继续使用缓存背景。', error);
            }
        } finally {
            window.clearTimeout(timeoutId);
            requestPending = false;
            if (!succeeded && retryCount < 5 && isLoginPage()) {
                retryCount += 1;
                window.clearTimeout(retryTimer);
                retryTimer = window.setTimeout(
                    () => syncHomeConfig(true),
                    Math.min(2500 * retryCount, 12000)
                );
            }
        }
    }

    function createBrandSide() {
        const side = document.createElement('section');
        side.className = 'custom-brand-side';
        side.dataset.spBrandVersion = '4';
        side.setAttribute('aria-label', '欢迎区域');

        const content = document.createElement('div');
        content.className = 'custom-brand-content';

        const logo = document.createElement('img');
        logo.className = 'custom-brand-logo';
        logo.alt = '';
        logo.draggable = false;
        logo.decoding = 'async';
        logo.src = document.querySelector('link[rel="icon"], link[rel="shortcut icon"]')?.href || '/favicon.ico';
        logo.addEventListener('error', () => { logo.hidden = true; }, { once: true });

        const title = document.createElement('h1');
        title.className = 'custom-brand-title';
        title.textContent = '欢迎回来';

        const slogan = document.createElement('p');
        slogan.className = 'custom-brand-slogan';
        slogan.textContent = '登录后，继续访问你的导航空间';

        content.append(logo, title, slogan);
        side.appendChild(content);
        return side;
    }

    function createFormSide(toolbar, form) {
        const side = document.createElement('section');
        side.className = 'custom-form-side';
        side.setAttribute('aria-label', '账号登录');

        if (toolbar) side.appendChild(toolbar);

        const heading = document.createElement('header');
        heading.className = 'custom-form-heading';

        const title = document.createElement('h2');
        title.className = 'custom-form-heading__title';
        title.textContent = '账号登录';

        const description = document.createElement('p');
        description.className = 'custom-form-heading__description';
        description.textContent = '请输入账号和密码以继续';
        heading.append(title, description);

        const footer = document.createElement('a');
        footer.className = 'custom-login-home-link';
        footer.href = '/';
        footer.textContent = '返回首页';

        side.append(heading, form, footer);
        return side;
    }

    function initializeLoginLayout() {
        if (!isLoginPage()) return;

        const loginContainer = document.querySelector('.login-container');
        const loginCard = loginContainer?.querySelector('.login-card') || document.querySelector('.login-card');
        const content = loginCard?.querySelector('.n-card__content');
        if (!loginCard || !content) return;

        const existingForm = content.querySelector('form.n-form') || content.querySelector('form');
        const existingBrand = content.querySelector('.custom-brand-side');
        const existingFormSide = content.querySelector('.custom-form-side');
        const alreadyComplete = !!(
            existingBrand && existingFormSide && existingForm && existingFormSide.contains(existingForm)
        );

        if (alreadyComplete) {
            if (existingBrand.dataset.spBrandVersion !== '4') {
                existingBrand.replaceWith(createBrandSide());
            }
            loginCard.dataset.spGlassLayout = '1';
            applyLoginResponsive();
            paintLoginBackground();
            return;
        }

        if (!existingForm) return;

        const toolbar = [...content.querySelectorAll('.mb-5')].find(element =>
            !existingForm.contains(element) && !element.contains(existingForm)
        ) || null;

        loginCard.dataset.spGlassLayout = '1';
        setImportantStyle(loginCard, 'display', 'flex');
        setImportantStyle(loginCard, 'flex-direction', 'row');
        setImportantStyle(loginCard, 'width', '920px');
        setImportantStyle(loginCard, 'max-width', '94vw');
        setImportantStyle(loginCard, 'min-height', '540px');
        setImportantStyle(loginCard, 'padding', '0');
        setImportantStyle(loginCard, 'overflow', 'hidden');

        const brandSide = existingBrand || createBrandSide();
        const formSide = createFormSide(toolbar, existingForm);
        content.replaceChildren(brandSide, formSide);

        setImportantStyle(content, 'display', 'flex');
        setImportantStyle(content, 'flex-direction', 'row');
        setImportantStyle(content, 'align-items', 'stretch');
        setImportantStyle(content, 'width', '100%');
        setImportantStyle(content, 'min-height', '540px');
        setImportantStyle(content, 'padding', '0');
        setImportantStyle(content, 'gap', '0');

        loginContainer?.setAttribute('data-sp-login-layout', '1');
        applyLoginResponsive();
        paintLoginBackground();
    }

    function applyLoginResponsive() {
        const loginCard = document.querySelector('.login-card[data-sp-glass-layout="1"]');
        const content = loginCard?.querySelector('.n-card__content');
        const brandSide = content?.querySelector('.custom-brand-side');
        const formSide = content?.querySelector('.custom-form-side');
        if (!loginCard || !content || !brandSide || !formSide) return;

        const mobile = window.matchMedia('(max-width: 760px)').matches;
        const mode = mobile ? 'mobile' : 'desktop';
        if (content.dataset.spResponsive !== mode) {
            content.dataset.spResponsive = mode;
            setImportantStyle(content, 'flex-direction', mobile ? 'column' : 'row');
            setImportantStyle(content, 'min-height', mobile ? '0' : '540px');
            setImportantStyle(loginCard, 'width', mobile ? '94vw' : '920px');
            setImportantStyle(loginCard, 'max-width', '94vw');
            setImportantStyle(loginCard, 'min-height', mobile ? '0' : '540px');
            setImportantStyle(loginCard, 'overflow', mobile ? 'visible' : 'hidden');
            setImportantStyle(brandSide, 'flex', mobile ? '0 0 auto' : '1 1 52%');
            setImportantStyle(formSide, 'flex', mobile ? '1 1 auto' : '1 1 48%');
        }
    }

    function startLoginMode() {
        if (!isLoginPage() || loginModeStarted) return;
        loginModeStarted = true;
        loadCachedHomeBackground();
        if (!loginSyncInterval) {
            loginSyncInterval = window.setInterval(() => syncHomeConfig(true), 60000);
        }
        window.setTimeout(() => syncHomeConfig(true), 100);
    }

    function scheduleLoginUpdate() {
        if (updateFrame) return;
        updateFrame = requestAnimationFrame(() => {
            updateFrame = 0;
            if (!isLoginPage()) {
                if (loginSyncInterval) {
                    window.clearInterval(loginSyncInterval);
                    loginSyncInterval = null;
                }
                if (retryTimer) {
                    window.clearTimeout(retryTimer);
                    retryTimer = null;
                }
                loginModeStarted = false;
                return;
            }
            startLoginMode();
            initializeLoginLayout();
            applyLoginResponsive();
            paintLoginBackground();
            syncHomeConfig();
        });
    }

    const loginObserver = new MutationObserver(scheduleLoginUpdate);
    loginObserver.observe(document.documentElement, {
        childList: true,
        subtree: true
    });

    window.addEventListener('popstate', scheduleLoginUpdate);
    window.addEventListener('pageshow', scheduleLoginUpdate);
    window.addEventListener('resize', applyLoginResponsive, { passive: true });
    window.addEventListener('focus', () => syncHomeConfig(true));
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) syncHomeConfig(true);
    });

    startLoginMode();
    scheduleLoginUpdate();
})();






/* =========================================================
   03. Sun-Panel V2 · 分组折叠（按实际 .item-list 结构）
   ---------------------------------------------------------
   V2 页面结构：
     <div id="item-group-{onlyName}" class="item-list item-group-{onlyName}">
       <div class="... flex items-center">
         <span class="group-title">...</span>
         <div class="group-buttons">添加 / 排序</div>
       </div>
       <VueDraggable class="icon-small-box / icon-info-box">...</VueDraggable>
     </div>

   折叠时只隐藏标题行之外的直接子节点，绝不隐藏标题或原生操作按钮。
   折叠状态是本机浏览器记忆；内容居中状态则由分组标题标记供所有访客共享。
   ========================================================= */
(() => {
    'use strict';

    if (window.__spGroupCollapseV2ActualDom) return;
    window.__spGroupCollapseV2ActualDom = true;

    const ROOT_SELECTOR = '.item-list[id^="item-group-"]';
    const TITLE_SELECTOR = '.group-title';
    const STORAGE_KEY = 'sp_collapse_v2';
    let frame = 0;
    let observer = null;


    /* 03.1 状态存储 */
    function readState() {
        try {
            const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
            return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
        } catch {
            return {};
        }
    }

    function saveState(key, collapsed) {
        const state = readState();
        state[key] = !!collapsed;
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
        catch { /* 存储禁用时仍可折叠当前页面 */ }
    }


    /* 03.2 实际 V2 分组身份 */
    function getKey(root, title) {
        const id = root.getAttribute('id');
        if (id) return 'id:' + id;

        const uniqueClass = [...root.classList].find(name => name.startsWith('item-group-'));
        if (uniqueClass) return 'class:' + uniqueClass;

        return 'title:' + (title?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    }


    /* 03.3 找到分组标题行和内容节点 */
    function getParts(root) {
        const titleText = root.querySelector(TITLE_SELECTOR);
        if (!titleText) return null;

        // V2 源码中 .group-title 是标题行的直接子级 span；其父节点同时包含 group-buttons。
        const header = titleText.parentElement;
        if (!header || header.parentElement !== root) return null;

        const contents = [...root.children].filter(element => element !== header);
        if (!contents.length) return null;

        return { titleText, header, contents };
    }


    /* 03.4 创建或复用折叠按钮
       不检测、不隐藏任何原生按钮，确保添加/排序等控件始终可用。 */
    function ensureButton(root, header, parts) {
        let button = header.querySelector(':scope > .sp-toggle');

        if (!button) {
            button = document.createElement('button');
            button.type = 'button';
            button.className = 'sp-toggle';
            button.innerHTML = '<span class="sp-arrow" aria-hidden="true"></span>';
            button.setAttribute('aria-label', '折叠分组');
            button.setAttribute('aria-expanded', 'true');
            button.title = '折叠分组';

            button.addEventListener('click', event => {
                event.preventDefault();
                event.stopPropagation();

                const current = getParts(root);
                if (!current) return;

                const collapsed = button.getAttribute('aria-expanded') === 'true';
                setCollapsed(root, current.header, current.contents, button, collapsed, true);
            });
        }

        // append 到标题行尾部：原生添加/排序按钮在前，折叠按钮在最后。
        if (header.lastElementChild !== button) header.appendChild(button);
        return button;
    }


    /* 03.5 应用状态：只作用于标题行之后的节点 */
    function setCollapsed(root, header, contents, button, collapsed, persist) {
        root.classList.add('sp-section');
        header.classList.add('sp-title-row');
        root.classList.toggle('sp-collapsed', collapsed);

        contents.forEach(element => {
            element.classList.add('sp-collapse-content');
            if (element.hidden !== collapsed) element.hidden = collapsed;
            element.setAttribute('aria-hidden', collapsed ? 'true' : 'false');
        });

        button.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
        button.setAttribute('aria-label', collapsed ? '展开分组' : '折叠分组');
        button.title = collapsed ? '展开分组' : '折叠分组';

        if (persist) saveState(getKey(root, partsTitle(root)), collapsed);
    }

    function partsTitle(root) {
        return root.querySelector(TITLE_SELECTOR);
    }


    /* 03.6 初始化页面上全部真实分组 */
    function init() {
        const state = readState();

        document.querySelectorAll(ROOT_SELECTOR).forEach(root => {
            const parts = getParts(root);
            if (!parts) return;

            const { titleText, header, contents } = parts;
            const key = getKey(root, titleText);
            const button = ensureButton(root, header, parts);
            const collapsed = state[key] === true;

            setCollapsed(root, header, contents, button, collapsed, false);
        });
    }


    /* 03.7 动态渲染观察 */
    function schedule() {
        if (frame) return;
        frame = requestAnimationFrame(() => {
            frame = 0;
            init();
        });
    }

    function boot() {
        init();
        observer = new MutationObserver(schedule);
        observer.observe(document.body || document.documentElement, {
            childList: true,
            subtree: true
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot, { once: true });
    } else {
        boot();
    }

    window.__SP_COLLAPSE_DIAG__ = () => ({
        status: 'v2-item-list-dom',
        groups: document.querySelectorAll(ROOT_SELECTOR).length,
        buttons: document.querySelectorAll(ROOT_SELECTOR + ' .sp-toggle').length,
        collapsed: document.querySelectorAll(ROOT_SELECTOR + '.sp-collapsed').length
    });
})();




/* =========================================================
   04. 统一诊断入口
   浏览器控制台执行 __SP_CUSTOM_DIAG__()
   不读取或输出登录令牌、账号密码和完整背景图片地址。
   ========================================================= */
window.__SP_CUSTOM_DIAG__ = function () {
    const login = window.__spLoginDiagnosticState || {};
    let backgroundCacheAvailable = false;
    try {
        backgroundCacheAvailable = !!localStorage.getItem('sp:login-home-background:v1');
    } catch { /* 忽略 */ }

    return {
        loginLayoutReady: !!document.querySelector('.login-card[data-sp-glass-layout="1"] .custom-form-side form'),
        loginBackgroundLayerFound: !!login.backgroundLayerFound,
        loginBackgroundImageApplied: !!login.backgroundImageApplied,
        loginBackgroundFallbackActive: !!login.fallbackActive,
        loginBackgroundRequestStatus: login.requestStatus || 'not-requested',
        loginBackgroundRequestError: login.requestError || null,
        loginBackgroundCacheAvailable: backgroundCacheAvailable,
        center: typeof window.__SP_CENTER_DIAG__ === 'function' ? window.__SP_CENTER_DIAG__() : null,
        collapse: typeof window.__SP_COLLAPSE_DIAG__ === 'function' ? window.__SP_COLLAPSE_DIAG__() : null
    };
};
