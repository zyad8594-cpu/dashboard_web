$(document).ready(function () {
    /*****************************************************/
    //
    $('.topbar .actions .user-area > i').on('click', function () {
        $('.topbar .actions .user-area div').slideToggle(300);
    });
    //
    $('.topbar .actions .notifications > i').on('click', function () {
        $('.topbar .actions .notifications > div').slideToggle(300);
    });
    //
    $('.warpper .topbar .title i').on('click', function () {
        $('.warpper').toggleClass('mini-warpper');
    });
    /*****************************************************/
});