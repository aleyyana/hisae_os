
export function createWidgetElement(config, size = config.defaultSize || "medium") {

    const dimensions = config.sizes?.[size] || {
        width: config.width,
        height: config.height
    };

    const widget = document.createElement("article");

    widget.className = "desktop-widget";

    widget.dataset.widget = config.id;
    widget.dataset.size = size;

    Object.assign(widget.style, {
        width: `${dimensions.width}px`,
        height: `${dimensions.height}px`
    });

    widget.innerHTML = `

        <header class="widget-header">

            <span class="widget-title">
                ${config.name}
            </span>

            <div class="widget-actions">

                <button
                    class="widget-size-toggle"
                    data-widget-action="cycle-size"
                    aria-label="Change widget size"
                    title="Change size">
                    ${size.toUpperCase()}
                </button>

                <button
                    class="widget-close"
                    data-widget-action="close"
                    aria-label="Close ${config.name}">
                    ×
                </button>

            </div>

        </header>

        <div class="widget-content">
            ${config.render()}
        </div>

    `;

    return widget;
}
