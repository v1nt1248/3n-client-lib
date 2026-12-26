import { defineComponent, h, inject, nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Ui3nBottomPanel from '../src/components/ui3n-bottom-panel/ui3n-bottom-panel.vue';
import Ui3nBottomPanelProvider from '../src/components/ui3n-bottom-panel/ui3n-bottom-panel-provider.vue';
import bottomPanels from '../src/plugins/bottom-panels/bottom-panels';
import { BOTTOM_PANELS_KEY } from '../src/constants';
import type { BottomPanelsPlugin } from '../src/plugins/bottom-panels/types';

describe('Ui3nBottomPanel', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  function mountPanel(props: Record<string, unknown> = {}, slots?: Record<string, unknown>) {
    return mount(Ui3nBottomPanel, {
      props: { modelValue: true, ...props } as never,
      slots: slots as never,
    });
  }

  it('renders nothing while closed', () => {
    const wrapper = mountPanel({ modelValue: false });

    expect(wrapper.find('[data-ui3n="bottom-panel"]').exists()).toBe(false);
  });

  it('renders the default slot content while open', () => {
    const wrapper = mountPanel({}, { default: () => h('div', 'panel content') });

    expect(wrapper.find('[data-ui3n="bottom-panel"]').exists()).toBe(true);
    expect(wrapper.text()).toContain('panel content');
  });

  it('closes on handle click', async () => {
    const wrapper = mountPanel();

    await wrapper.find('[role="button"]').trigger('click');

    expect(wrapper.emitted('update:modelValue')).toEqual([[false]]);
  });

  it('does not close on overlay click by default', async () => {
    const wrapper = mountPanel();

    await wrapper.find('[data-ui3n="bottom-panel-overlay"]').trigger('click');

    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('closes on overlay click when closeOnOverlayClick is set', async () => {
    const wrapper = mountPanel({ closeOnOverlayClick: true });

    await wrapper.find('[data-ui3n="bottom-panel-overlay"]').trigger('click');

    expect(wrapper.emitted('update:modelValue')).toEqual([[false]]);
  });

  it('closes on body click by default', async () => {
    const wrapper = mountPanel();

    await wrapper.find('[data-ui3n="bottom-panel-panel"]').trigger('click');

    expect(wrapper.emitted('update:modelValue')).toEqual([[false]]);
  });

  it('does not close on body click when closeOnBodyClick is false', async () => {
    const wrapper = mountPanel({ closeOnBodyClick: false });

    await wrapper.find('[data-ui3n="bottom-panel-panel"]').trigger('click');

    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('renders a custom closeIcon slot and still closes on click', async () => {
    const wrapper = mountPanel(
      {},
      {
        closeIcon: () => h('span', { class: 'custom-close-icon' }, 'x'),
      },
    );

    expect(wrapper.find('.custom-close-icon').exists()).toBe(true);

    await wrapper.find('.custom-close-icon').trigger('click');

    expect(wrapper.emitted('update:modelValue')).toEqual([[false]]);
  });

  it('applies maxHeight to the panel body variable', () => {
    const wrapper = mountPanel({ maxHeight: '50dvh' });

    expect(wrapper.find('[style*="--ui3n-bottom-panel-body-max-height"]').attributes('style')).toContain(
      '--ui3n-bottom-panel-body-max-height: 50dvh',
    );
  });

  it('applies the default scrollbar props', () => {
    const wrapper = mountPanel();

    const style = wrapper.find('[data-ui3n="scrollbar-vertical"]').attributes('style') ?? '';

    expect(style).toContain('--ui3n-scrollbar-track-width: 8px');
    expect(style).toContain('--ui3n-scrollbar-thumb-active-color: var(--color-bg-control-accent-hover)');
  });

  it('lets scrollbarProps override the scrollbar defaults', () => {
    const wrapper = mountPanel({
      scrollbarProps: { trackWidth: 12, thumbColor: 'red' },
    });

    const style = wrapper.find('[data-ui3n="scrollbar-vertical"]').attributes('style') ?? '';

    expect(style).toContain('--ui3n-scrollbar-track-width: 12px');
    expect(style).toContain('--ui3n-scrollbar-thumb-color: red');
    expect(style).toContain('--ui3n-scrollbar-thumb-active-color: var(--color-bg-control-accent-hover)');
  });
});

describe('Ui3nBottomPanelProvider', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  });

  afterEach(() => {
    document.body.innerHTML = '';
    vi.unstubAllGlobals();
  });

  it('renders a panel opened with the plugin and resolves its promise on close', async () => {
    const content = defineComponent({
      name: 'PanelContent',
      render: () => h('div', { class: 'plugin-panel-content' }, 'from code'),
    });

    let plugin: BottomPanelsPlugin | undefined;
    const Host = defineComponent({
      setup() {
        plugin = inject<BottomPanelsPlugin>(BOTTOM_PANELS_KEY);
        return () => h(Ui3nBottomPanelProvider);
      },
    });

    mount(Host, { global: { plugins: [bottomPanels] } });

    const promise = plugin!.$openBottomPanel(content as never, {} as never, {
      closeOnOverlayClick: true,
    });

    await nextTick();

    expect(document.body.querySelector('.plugin-panel-content')?.textContent).toBe('from code');

    const handle = document.body.querySelector('[data-ui3n="bottom-panel"] [role="button"]') as HTMLElement;
    handle.click();

    await expect(promise).resolves.toEqual({ event: 'close' });

    await nextTick();

    expect(document.body.querySelector('[data-ui3n="bottom-panel"]')).toBeNull();
  });
});
