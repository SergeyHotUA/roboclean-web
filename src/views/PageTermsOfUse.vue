<template>
  <div class="block-term-of-use">
    <div class="container">
      <div class="block-term-of-use-inner">
        <h1 class="title">Terms of use</h1>
        <ul class="content">
          <li>Subscribe to Premium for unlimited access.</li>
          <li>Subscription plans are available at different prices.</li>
          <li>All prices may change without notice. From time to time, we may offer promotional prices for a limited period. Due to the time-sensitive nature of these promotions, we cannot offer retroactive discounts or refunds for previous purchases.</li>
          <li>Payment will be charged to your Apple ID upon confirmation of purchase.</li>
          <li>Subscription automatically renews unless auto-renew is turned off at least 24-hours before the end of the current period.</li>
          <li>Manage subscriptions in your Apple ID settings.</li>
          <li>Current subscription cannot be canceled during the active period.</li>
          <li>You can disable auto-renewal in Apple ID settings, but active subscriptions cannot be canceled.</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>

export default {
  name: 'PageTermsOfUse',
}
</script>

<style lang="sass">
.block-term-of-use
  background: radial-gradient(36.91% 304.36% at 29.14% 58.59%, #F3F7FF 33.15%, #CEDFFF 100%)
  padding: 56px 0
  .title
    font-size: 24px
    font-weight: 600
    margin-bottom: 24px
    text-align: center
  .content
    font-size: 18px

@media (max-width: 991px)
  .block-term-of-use
    .title
      font-size: 22px
    .content
      font-size: 16px

@media (max-width: 768px)
  .block-term-of-use
    padding: 30px 0
    .title
      font-size: 20px
    .content
      font-size: 18px

@media (max-width: 575px)
  .block-term-of-use
    font-size: 18px
  .content
    font-size: 15px

</style>
