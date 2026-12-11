<template>
  <div class="block-term-of-use">
    <div class="container">
      <div class="block-term-of-use-inner">
        <h1 class="title">Terms of use</h1>
        <ul class="content">
          <li>You can subscribe for a premium account with unlimited and no ads.</li>
          <li>Subscription is from $1.99/week.</li>
<!--          <li>You can subscribe for a premium account with unlimited and no ads.</li>-->
          <li>All prices are subject to change without notification.
We occasionally run promotion prices as incentives or limited time opportunities for qualifying purchases made during the promotional time period.
Due to the time sensitive and promotional nature of these events we are unable to offer price protection or retroactive discounts or refunds for previous purchases in the event of a price reduction or promotional offering.</li>
          <li>Payment will be charged to the iTunes account at confirmation of purchase.</li>
          <li>Subscription automatically renews unless auto-renew is turned off at least 24-hours before the end of the current period.</li>
          <li>Account will be charged for renewal within 24-hours prior to the end of the current period, and identify the cost of the renewal.</li>
          <li>Subscriptions may be managed by the user and auto renewal may be turned off by going to the user's iTunes Account Settings after purchase.</li>
          <li>No cancellation of the current subscription is allowed during the active subscription period.</li>
          <li>You may turn off the auto-renewal of your subscription via your itunes Account Settings.
However, you are not able to cancel the current subscription during its active period.</li>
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
