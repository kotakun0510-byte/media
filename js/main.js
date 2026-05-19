$(document).ready(function () {

/* --------------------------------------
  HAMBURGER
----------------------------------------- */
$('#toggle_btn').on('click', function () {
  $(this).toggleClass('open');
  if ($(this).hasClass('open')) {
    $('#nav').show();
    setTimeout(function () {
      $('#nav').addClass('open slide');
    }, 10);
  } else {
    $('#nav').removeClass('slide');
    setTimeout(function () {
      $('#nav').hide().removeClass('open');
    }, 300);
  }
});

$('#nav a').on('click', function () {
  $('#toggle_btn').removeClass('open');
  $('#nav').removeClass('slide');
  setTimeout(function () {
    $('#nav').hide().removeClass('open');
  }, 300);
});

  /* --------------------------------------
  PICK UP / SLICK 
----------------------------------------- */
$('.slide-area').slick({
  autoplay: false,
  slidesToShow: 3,
  slidesToScroll: 1,
  arrows: false,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
      }
    }
  ]
});

  /* -------------------------------------
  FEATURE / FADE IN
------------------------------------------ */
$(window).on('scroll', function () {
  $('.item').each(function () {
    var elemTop = $(this).offset().top;
    var scrollBottom = $(window).scrollTop() + $(window).height();
    if (elemTop < scrollBottom - 200) {
      $(this).addClass('is-show');
    }
  });
});
});