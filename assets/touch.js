// Sonic Port: touch controls + gamepad status.
//
// Touch buttons dispatch the same KeyboardEvents that the page-level keyboard
// handlers and the wasm core rely on (the events bubble to `document`).
// A physical gamepad is read by the wasm core through the Web Gamepad API;
// the chip below only reflects what is connected.
(function() {
	var touchOverlay = document.getElementById("touch-controls");
	var chip = document.getElementById("controllerchip");
	var hintBar = document.getElementById("hintbar");
	if (!touchOverlay || !chip) return;

	var isTouchDevice = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

	function showChip(text) {
		chip.textContent = text;
		chip.hidden = !text;
	}

	// ---- touch buttons ----
	function fireKey(code, start) {
		var evt = new KeyboardEvent(start ? "keydown" : "keyup", {
			code: code,
			key: (code.startsWith("Key") ? code.slice(3).toLowerCase() : code === "Space" ? " " : code),
			bubbles: true,
			cancelable: true,
		});
		document.dispatchEvent(evt);
	}

	function bindTouch(btn) {
		var code = btn.getAttribute("data-key");
		if (!code) return;
		var dispKey = (code === "Enter") ? "Enter" : (code === "Space" ? " " : (code.indexOf("Key") === 0 ? code.slice(3).toLowerCase() : code));
		function press(e) {
			if (e) e.preventDefault();
			btn.classList.add("active");
			fireKey(code, true);
		}
		function release(e) {
			if (e) e.preventDefault();
			if (!btn.classList.contains("active")) return;
			btn.classList.remove("active");
			fireKey(code, false);
		}
		btn.addEventListener("pointerdown", press);
		btn.addEventListener("pointerup", release);
		btn.addEventListener("pointercancel", release);
		btn.addEventListener("pointerleave", release);
		btn.addEventListener("contextmenu", function(e) { e.preventDefault(); });
	}

	var touchButtons = touchOverlay.querySelectorAll(".touch-btn");
	for (var i = 0; i < touchButtons.length; i++) bindTouch(touchButtons[i]);

	// ---- gamepad status ----
	var gamepadConnected = false;
	function scanGamepads() {
		var found = null;
		if (navigator.getGamepads) {
			var pads = navigator.getGamepads();
			for (var j = 0; j < pads.length; j++) {
				if (pads[j] && pads[j].connected) { found = pads[j]; break; }
			}
		}
		gamepadConnected = !!found;
		if (gamepadConnected) {
			var n = pads.indexOf(found) + 1;
			showChip("◉ Gamepad " + n + " connected");
			touchOverlay.classList.add("hidden-gamepad");
		} else if (isTouchDevice) {
			showChip("◎ Touch controls");
			touchOverlay.classList.remove("hidden-gamepad");
		} else {
			showChip("");
		}
	}

	if (window.matchMedia) {
		var coarseQuery = window.matchMedia("(pointer: coarse)");
		var applyTouch = function() {
			isTouchDevice = coarseQuery.matches;
			if (isTouchDevice && !gamepadConnected) touchOverlay.hidden = false;
			else if (!isTouchDevice) touchOverlay.hidden = true;
			scanGamepads();
		};
		if (coarseQuery.addEventListener) coarseQuery.addEventListener("change", applyTouch);
		applyTouch();
	}

	if (navigator.getGamepads) {
		window.addEventListener("gamepadconnected", scanGamepads);
		window.addEventListener("gamepaddisconnected", function() {
			setTimeout(scanGamepads, 300);
		});
		window.setInterval(scanGamepads, 2000);
	}

	// keep the desktop hint bar from clashing with touch overlays
	if (hintBar) hintBar.hidden = isTouchDevice;

	// the upload card disappearing means a ROM is running: drop the hint bar
	// so it does not sit over the emulator
	var ffd = document.getElementById("ffd");
	if (ffd && hintBar && window.MutationObserver) {
		var hintObserver = new MutationObserver(function() {
			if (getComputedStyle(ffd).display === "none") hintBar.hidden = true;
		});
		hintObserver.observe(ffd, { attributes: true, attributeFilter: ["style"] });
	}
})();
