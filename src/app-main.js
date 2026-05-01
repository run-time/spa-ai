// app-main.js
import { appStore, addMappedListeners } from './app-state.js';
import './components/counter-input.js';
import './components/counter-output.js';

class AppMain extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }
  connectedCallback() {
    this.render();
    this.addListeners();
    this.unsubscribe = appStore.subscribe(() => {
      this.render();
      this.addListeners();
    });
  }
  disconnectedCallback() {
    this.unsubscribe && this.unsubscribe();
  }
  addListeners() {
    addMappedListeners(this.shadowRoot, {
      '#counter-output': () => appStore.dispatch({ type: 'CHANGE_THEME' }),
      '#increment-button': () => appStore.dispatch({ type: 'INCREMENT' }),
      '#decrement-button': () => appStore.dispatch({ type: 'DECREMENT' }),
      '#reset-button': () => appStore.dispatch({ type: 'RESET' })
    });
  }
  render() {
    const state = appStore.getState();

    const componentStyle = `
      <style>
        .container {
          font-family: sans-serif;
          padding: 16px;
          max-width: 400px;
          text-align: center;
          margin: auto;
        }
        .button {
          margin-right: 8px;
          color: #fff;
          border: none;
          padding: 8px 16px;
          font-size: 1rem;
          cursor: pointer;
        }
        .inc-btn {
          background: #3E9651;
        }
        .dec-btn {
          background: #CC2529;
        }
        .reset-btn {
          background: #ccc;
          color: #000;
        }
        .output-container {
          margin-top: 16px;
        }
      </style>
    `;

    const componentDom = `
      <div class="container">
        <h2>SPA-AI</h2>
        <div>
          <button id="increment-button" class="button inc-btn">Increment</button>
          <button id="decrement-button" class="button dec-btn">Decrement</button>
          <button id="reset-button" class="button reset-btn">Reset</button>
        </div>
        <div class="output-container">
          <counter-output id="counter-output" theme="${state.theme}" value="${state.count}" label="clicks" size="200"></counter-output>
        </div>
        <counter-input label="Increment by ${state.inc}" which="inc" color="#3E9651"></counter-input>
        <counter-input label="Decrement by ${state.dec}" which="dec" color="#CC2529"></counter-input>
      </div>
    `;

    this.shadowRoot.innerHTML = `${componentStyle}${componentDom}`;
  }
}

customElements.define('app-main', AppMain);
