import { Component, Prop, Event, EventEmitter, h } from '@stencil/core';

/**
 * @slot - Conteúdo do alerta, exibido quando `text` não é informado
 */
@Component({
  tag: 'atom-alert',
  styleUrl: 'atom-alert.scss',
  shadow: true,
})
export class AtomAlert {
  /** Define a largura e a altura do alerta */
  @Prop() device: 'web' | 'mobile' = 'web';

  /** Define as cores de fundo e de borda */
  @Prop() status: 'success' | 'error' | 'warning' | 'info' = 'info';

  /** Ícone exibido antes do conteúdo */
  @Prop() icon: 'check' | 'error' | 'warning' | 'info' = 'info';

  /** Texto do alerta; quando informado, substitui o conteúdo do slot */
  @Prop() text?: string;

  /** Classe de cor do texto, como `text-red-700` */
  @Prop({ attribute: 'textcolor' }) textColor?: string;

  /** Classe de cor dos ícones, como `icon-red-600` */
  @Prop({ attribute: 'iconcolor' }) iconColor?: string;

  /** Classe de cor da borda esquerda, como `stroke-red-200` */
  @Prop({ attribute: 'strokecolor' }) strokeColor?: string;

  /** Exibe o botão de fechar */
  @Prop({ attribute: 'hascloseicon' }) hasCloseIcon: boolean = false;

  /** Exibe o ícone antes do conteúdo */
  // eslint-disable-next-line stencil/ban-default-true -- public API, to be changed in task 2.4
  @Prop({ attribute: 'hasstatusicon' }) hasStatusIcon: boolean = true;

  /** Evento emitido ao clicar no botão de fechar */
  @Event() atomClick!: EventEmitter<void>;

  private handleClick = () => {
    this.atomClick.emit();
  };

  private renderIcon() {
    if (!this.hasStatusIcon) return null;

    const iconClass = `icon ${this.iconColor || ''}`;

    const icons = {
      check: (
        <svg viewBox="0 0 24 24" class={iconClass} width="24" height="24">
          <path d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" stroke-width="2" />
        </svg>
      ),
      error: (
        <svg viewBox="0 0 24 24" class={iconClass} width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2" />
          <line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" stroke-width="2" />
          <circle cx="12" cy="16" r="1" fill="currentColor" />
        </svg>
      ),
      warning: (
        <svg viewBox="0 0 24 24" class={iconClass} width="24" height="24">
          <path d="M12 2L2 22h20L12 2z" fill="none" stroke="currentColor" stroke-width="2" />
          <line x1="12" y1="8" x2="12" y2="14" stroke="currentColor" stroke-width="2" />
          <circle cx="12" cy="17" r="1" fill="currentColor" />
        </svg>
      ),
      info: (
        <svg viewBox="0 0 24 24" class={iconClass} width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2" />
          <line x1="12" y1="10" x2="12" y2="16" stroke="currentColor" stroke-width="2" />
          <circle cx="12" cy="7" r="1" fill="currentColor" />
        </svg>
      ),
    };

    return icons[this.icon] || icons['info'];
  }

  private renderCloseIcon() {
    if (!this.hasCloseIcon) return null;

    return (
      <button
        class={`close-icon ${this.iconColor || ''}`}
        aria-label="Fechar alerta"
        onClick={this.handleClick}
      >
        ✖
      </button>
    );
  }

  private renderContent() {
    return (
      <div class={`content ${this.textColor || ''}`}>{this.text ? this.text : <slot></slot>}</div>
    );
  }

  render() {
    const classes = [
      'alert',
      `alert--${this.status}`,
      this.device === 'mobile' ? 'alert--mobile' : '',
      this.strokeColor,
    ].join(' ');

    return (
      <div class={classes}>
        {this.renderIcon()}
        {this.renderContent()}
        {this.renderCloseIcon()}
      </div>
    );
  }
}
