<template>
  <div class="default-layout">
    <SharedHeader />
    <main class="main">
      <div class="container">
        <slot />
      </div>
    </main>
    <SharedFooter />
  </div>
</template>

<style lang="scss">
.default-layout {
  box-sizing: border-box;
  position: relative;
  min-height: 100vh;
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 40px;
  display: flex;
  flex-direction: column;
  font-family: $ff-dm-sans;

  @include vp-767 {
    padding: 0 $layout-padding-x-mobile;
  }
}
</style>
