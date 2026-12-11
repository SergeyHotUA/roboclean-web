<template>
    <header>
        <div class="container">
            <div v-if="screenWidth > 768" class="header-desktop">
                <div class="row">
                    <div class="col-lg-3 col-md-3">
                        <router-link :to="{name:'Home'}" class="logo">
                            <img src="@/assets/img/logo.svg" class="img-fluid" alt="RoboCleaner">
                            <span>RoboCleaner</span>
                        </router-link>
                    </div>
                    <div class="col-lg-9 col-md-9">
                        <div class="top-menu">
                            <ul>
                                <li>
                                    <router-link
                                            :to="{name:'Home', hash:'#block_screenshots'}">
                                        Screenshots
                                    </router-link>
                                </li>
                                <li>
                                    <router-link
                                            :to="{name:'Home', hash:'#block_why_robo_cleaner'}"
                                            class="long-a">Why RoboCleaner
                                    </router-link>
                                </li>
                                <li  v-if="false">
                                    <router-link
                                            :to="{name:'Home', hash:'#block_subscribe'}">
                                        Subscribe
                                    </router-link>
                                </li>
                                <li v-if="false">
                                    <router-link :to="{name:'Home', hash:'#block_plans'}">
                                        Plans
                                    </router-link>
                                </li>
                                <li><a href="https://apps.apple.com/us/app/robocleaner/id1603385704"
                                       class="download check_download_link">Download</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

            </div>
            <div v-else class="header-mobile">
                <router-link class="logo" :to="{name:'Home'}">
                    <img src="@/assets/img/logo.svg" class="img-fluid" alt="RoboCleaner">
                    <span>RoboCleaner</span>
                </router-link>
                <div class="mobile-top-menu">
                    <nav class="navbar navbar-dark">
                        <button @click="isOpenMobileMenu = !isOpenMobileMenu"
                                class="navbar-toggler"
                                type="button"
                                data-toggle="collapse"
                                aria-expanded="false"
                                aria-label="Toggle navigation">
                            <span class="navbar-toggler-icon" :class="{active:isOpenMobileMenu}"></span>
                        </button>
                    </nav>
                    <div class="collapse" :class="{show:isOpenMobileMenu}">
                        <ul>
                            <li @click="isOpenMobileMenu = false">
                                <router-link
                                        :to="{name:'Home', hash:'#block_screenshots'}">
                                    Screenshots
                                </router-link>
                            </li>
                            <li @click="isOpenMobileMenu = false">
                                <router-link
                                        :to="{name:'Home', hash:'#block_why_robo_cleaner'}">
                                    Why RoboCleaner
                                </router-link>
                            </li>
                            <li @click="isOpenMobileMenu = false">
                                <router-link :to="{name:'Home', hash:'#block_subscribe'}">
                                    Subscribe
                                </router-link>
                            </li>
                            <li v-if="false" @click="isOpenMobileMenu = false">
                                <router-link :to="{name:'Home', hash:'#block_plans'}">
                                    Plans
                                </router-link>
                            </li>
                            <li><a href="https://apps.apple.com/us/app/robocleaner/id1603385704"
                                   class="download check_download_link">Download</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </header>
</template>

<script>
export default {
    name: "MainHeader",
    data() {
        return {
            isOpenMobileMenu: false,
            screenWidth: 0,
        };
    },
    mounted() {
        this.updateScreenWidth();
        this.onScreenResize();
    },
    methods: {
        onScreenResize() {
            window.addEventListener("resize", () => {
                this.updateScreenWidth();
            });
        },
        updateScreenWidth() {
            this.screenWidth = window.innerWidth;
        }
    }
}
</script>

<style lang="sass">

header
  background: linear-gradient(89.91deg, #8080E5 -1.36%, #828EE5 11.92%, #849CE4 31.66%, #86AAE4 50.1%, #88B8E4 71.71%, #8AC6E3 88.38%, #8CD4E3 103.19%)
  //-webkit-box-shadow: 0 5px 20px 0 rgba(119,119,119,1)
  //-moz-box-shadow: 0 5px 20px 0 rgba(119,119,119,1)
  //box-shadow: 0 5px 20px 0 rgba(119,119,119,1)
  position: fixed
  top: 0
  height: 95px
  width: 100%
  z-index: 10

  a
    color: white

    &:hover
      color: white

.header-desktop
  padding-top: 18px

  .logo
    display: block
    font-size: 16px
    font-weight: 500
    padding-top: 6px

    img
      padding-right: 10px
      margin-top: 6px

  .top-menu
    text-align: center

    ul
      display: flex
      display: -webkit-flex
      list-style: none
      justify-content: space-evenly
      margin-bottom: 0
      padding: 5px 0

    li
      display: flex
      display: -webkit-flex
      flex-direction: column
      font-size: 15px
      font-weight: 500
      -webkit-flex-direction: column
      text-align: center

      &:first-child
        padding-left: 0

      &:last-child
        padding-right: 0
        padding-left: 20px

    a
      padding: 12px 8px

    .download
      border: 1px solid white
      border-radius: 8px
      padding: 11px 18px

.header-mobile
  display: table
  padding: 0 15px 0 15px
  width: 100%

  > div
    display: table-cell
    width: 50%
    vertical-align: top

  .logo
    display: table-cell
    padding-top: 10px
    padding-bottom: 5px

    img
      height: 30px

  .navbar
    height: 46px
    padding: 0 16px

  button
    border: 0
    padding: 0
    position: absolute
    right: 0

    &:focus
      outline: none
  .navbar-toggler-icon
      background-image: url("@/assets/img/header_menu_btn.svg")
      background-repeat: no-repeat
      background-position: center center
      background-size: auto 15px
      &.active
        background-image: url("@/assets/img/header_menu_btn_active.svg")
  ul
    font-size: 17px
    list-style: none
    padding: 0
    text-align: right
  li
    padding: 5px 0

@media (max-width: 992px)
  .header-desktop
    .logo
      font-size: 14px
      padding-top: 3px

    .top-menu li
      font-size: 14px

      a
        padding: 12px

      .long-a
        padding: 5px 12px

@media (max-width: 768px)
  header
    height: auto

@media (max-width: 575px)
  header
    padding-top: 0

  .header-mobile .logo img
    padding-right: 6px

</style>
