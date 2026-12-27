
export function renderMobileCamera() {
    return `
        <div class="mobile-camera">

            <div class="mobile-camera-preview">
                <img
                    src="/assets/images/mobile/camera-hisae.jpg"
                    alt="Hisae"
                >
                <div class="camera-grid"></div>
            </div>

            <div class="mobile-camera-top">
                <span>⚡</span>
                <span>⌃</span>
                <span>◉</span>
            </div>

            <div class="mobile-camera-bottom">
                <div class="camera-modes">
                    <span>SLO-MO</span>
                    <span>VIDEO</span>
                    <strong>PHOTO</strong>
                    <span>PORTRAIT</span>
                </div>

                <div class="camera-controls">
                    <div class="camera-thumbnail">
                        <img src="/assets/images/mobile/camera-hisae.jpg">
                    </div>

                    <button class="camera-shutter"></button>

                    <button class="camera-flip">⟳</button>
                </div>
            </div>

        </div>
    `;
}

export function handleMobileCameraClick(event) {
    return false;
}

export function resetMobileCamera() {}
