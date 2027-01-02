import { Component, Prop, State, h } from '@stencil/core';

/**
 * @slot - Conteúdo exibido quando o menu está aberto
 */
@Component({
  tag: 'menu-accordion',
  styleUrl: 'menu-accordion.scss',
  shadow: true,
})
// eslint-disable-next-line stencil/required-prefix -- replaced by atom-accordion in task 2.5
export class MenuAccordion {
  /** Título exibido no cabeçalho */
  @Prop() heading: string = '';

  /** Define a largura e o tamanho do texto */
  @Prop() device: 'web' | 'mobile' = 'web';

  /** Define se o menu começa aberto; mudanças posteriores não têm efeito */
  @Prop() expanded: boolean = false;

  @State() isExpanded: boolean = false;

  componentWillLoad() {
    this.isExpanded = this.expanded;
  }

  private toggleAccordion() {
    this.isExpanded = !this.isExpanded;
  }

  private renderExpandIcon() {
    return (
      <div class="icon-wrapper">
        {this.isExpanded ? this.getExpandLessIcon() : this.getExpandMoreIcon()}
      </div>
    );
  }

  private getExpandMoreIcon() {
    return (
      <svg class="icon" width="16" height="16" viewBox="0 0 24 24">
        <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z" />
      </svg>
    );
  }

  private getExpandLessIcon() {
    return (
      <svg class="icon" width="16" height="16" viewBox="0 0 24 24">
        <path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z" />
      </svg>
    );
  }

  render() {
    return (
      <div class={`accordion ${this.device} ${this.isExpanded ? 'expanded' : ''}`}>
        <button
          class="accordion-header"
          onClick={() => this.toggleAccordion()}
          aria-expanded={this.isExpanded}
        >
          <span class="title">{this.heading}</span>
          {this.renderExpandIcon()}
        </button>

        <div class={`accordion-content ${this.isExpanded ? 'expanded' : 'collapsed'}`}>
          <div class="accordion-slot-wrapper">
            <slot></slot>
          </div>
        </div>
      </div>
    );
  }
}
