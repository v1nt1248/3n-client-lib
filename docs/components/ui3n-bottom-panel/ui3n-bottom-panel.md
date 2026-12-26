<script setup lang="ts">
  import { data } from '../component.data.ts';

  import Example01 from './Example01.vue';
  import Example01Raw from './Example01.vue?raw';
  import Example02 from './Example02.vue';
  import Example02Raw from './Example02.vue?raw';
  import Example03 from './Example03.vue';
  import Example03Raw from './Example03.vue?raw';
  import Example04Call from './Example04Call.vue';
  import Example04Raw from './Example04.vue?raw';

  const bottomPanelMeta = data.find(c => c.name === 'ui3n-bottom-panel');
</script>

# Ui3nBottomPanel

`Ui3nBottomPanel` is a sliding panel anchored to the bottom of the screen for mobile layouts. It can be used declaratively with `v-model`, or opened imperatively from the code with the `bottomPanels` plugin and the `<ui3n-bottom-panel-provider />` component.

<ComponentDoc
  :props="bottomPanelMeta.props"
  :events="bottomPanelMeta.events"
  :slots="bottomPanelMeta.slots"
  :exposes="bottomPanelMeta.exposes"
  :css-variables="bottomPanelMeta.cssVariables"
/>

## Core Concepts

To open bottom panels from the code, ensure that:

1. The `bottomPanels` plugin is registered during application initialization (`app.use(bottomPanels)`).
2. The `<ui3n-bottom-panel-provider />` component is embedded into the root Layout of your application structure.

## Usage Examples

### Basic usage

<DemoBlock
  title="Declarative bottom panel"
  description="Panel opened with v-model, with the default close handle and the body scrollbar."
  :code="Example01Raw"
>
  <Example01></Example01>
</DemoBlock>

### Custom close icon

The `closeIcon` slot replaces the default handle content, while the click on it still closes the panel.

<DemoBlock
  title="Custom close icon"
  description="The closeIcon slot with any custom template."
  :code="Example02Raw"
>
  <Example02></Example02>
</DemoBlock>

### Custom scrollbar

The `scrollbarProps` prop accepts all `Ui3nScrollbarVertical` props and overrides the panel scrollbar defaults.

<DemoBlock
  title="Custom scrollbar"
  description="Panel body scrollbar customized with the scrollbarProps prop."
  :code="Example03Raw"
>
  <Example03></Example03>
</DemoBlock>

### Opening from the code

<DemoBlock
  title="Open bottom panel with the plugin"
  description="The panel content is a component opened with $bottomPanels.open; panel options are passed as the third argument."
  :code="Example04Raw"
>
  <Example04Call></Example04Call>
</DemoBlock>
