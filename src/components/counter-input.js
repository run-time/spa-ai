// counter-input.js
import { appStore, addMappedListeners } from '../app-state.js';

class CounterInput extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }
  static get observedAttributes() {
    return ['label', 'which', 'color'];
  }

  connectedCallback() {
    this.render();
    addMappedListeners(
      this.shadowRoot,
      {
        input: (e) => {
          appStore.dispatch({
            type: 'CHANGE_VALUE',
            data: { which: this.getAttribute('which'), value: e.target.value }
          });
        }
      },
      'change'
    );
    this.unsubscribe = appStore.subscribe(() => this.render());
  }

  disconnectedCallback() {
    this.unsubscribe && this.unsubscribe();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const state = appStore.getState();
    const value = state[this.getAttribute('which')];
    const label = this.getAttribute('label') || '';
    const color = this.getAttribute('color') || '#333';

    const componentStyle = `
      <style>
        .input-container {
          margin-top: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .input-label {
          color: ${color};
          font-weight: bold;
          margin-right: 8px;
          display: block;
        }
        .input-range {
          width: 120px;
          vertical-align: middle;
          margin: 12px auto;
        }
      </style>
    `;

    const componentDom = `
      <div class="input-container">
        <label class="input-label">
          ${label}
          <input type="range" min="1" max="10" value="${value}" class="input-range" />
        </label>
      </div>
    `;

    this.shadowRoot.innerHTML = `${componentStyle}${componentDom}`;
  }
}

customElements.define('counter-input', CounterInput);
