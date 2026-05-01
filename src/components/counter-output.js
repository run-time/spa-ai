class CounterOutput extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['value', 'label', 'theme', 'fgColor', 'bgColor', 'size'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  get themes() {
    return {
      default: {
        fg: '#000000',
        bg: '#dadada'
      },
      red: {
        fg: '#ffffff',
        bg: '#f43c44'
      },
      orange: {
        fg: '#000000',
        bg: '#f4a63c'
      },
      yellow: {
        fg: '#000000',
        bg: '#ffcc3c'
      },
      green: {
        fg: '#ffffff',
        bg: '#4ca461'
      },
      blue: {
        fg: '#ffffff',
        bg: '#3c8ff4'
      },
      purple: {
        fg: '#ffffff',
        bg: '#9b3cf4'
      }
    };
  }

  get value() {
    return this.getAttribute('value') || '';
  }

  get label() {
    return this.getAttribute('label') || '';
  }

  get bgColor() {
    return this.getAttribute('bgColor') || this.themes[this.theme].bg;
  }

  get fgColor() {
    return this.getAttribute('fgColor') || this.themes[this.theme].fg;
  }

  get theme() {
    return this.getAttribute('theme') || 'default';
  }

  get size() {
    return Number.parseInt(this.getAttribute('size')) || 140;
  }

  render() {
    const size = this.size;
    const borderWidth = Math.round(size * 0.058);
    const innerBorderWidth = Math.round(size * 0.02);
    const fontSize = Math.round(size * 0.36);
    const labelFontSize = Math.round(size * 0.14);

    const componentStyle = `
      <style>
        :host {
          display: inline-block;
          position: relative;
        }

        .container {
          position: relative;
          display: inline-block;
        }

        .main-circle {
          width: ${size}px;
          height: ${size}px;
          border-radius: 50%;
          border: ${borderWidth}px solid #909090;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          z-index: 10;
          background-color: ${this.bgColor};
          flex-direction: column;
        }

        .inner-border {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: ${innerBorderWidth}px solid white;
        }

        .value-text {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: ${fontSize}px;
          font-weight: bold;
          color: ${this.fgColor};
          z-index: 20;
          position: relative;
          line-height: 1;
          margin: 0;
        }

        .label-text {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: ${labelFontSize}px;
          color: ${this.fgColor};
          z-index: 20;
          position: relative;
          margin: 0;
          margin-top: -2px;
          opacity: 0.6;
        }
      </style>
    `;

    const componentDom = `
      <div class="container">
        <div class="main-circle">
          <div class="inner-border"></div>
          <div class="value-text">${this.value}</div>
          <div class="label-text">${this.label}</div>
        </div>
      </div>
    `;

    this.shadowRoot.innerHTML = `${componentStyle}${componentDom}`;
  }
}

customElements.define('counter-output', CounterOutput);
