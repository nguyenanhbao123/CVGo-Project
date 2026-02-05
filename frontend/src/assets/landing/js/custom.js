(function ($) {

  "use strict";

  // Header Type = Fixed
  $(window).scroll(function () {
    var scroll = $(window).scrollTop();
    var box = $('.header-text').height();
    var header = $('header').height();

    if (scroll >= box - header) {
      $("header").addClass("background-header");
    } else {
      $("header").removeClass("background-header");
    }
  });


  // Acc
  var updateNaccsHeight = function () {
    var activeIndex = $(".naccs .menu div.active").index();
    var listItemHeight = $(".naccs ul")
      .find("li:eq(" + activeIndex + ")")
      .innerHeight();
    $(".naccs ul").height(listItemHeight + "px");
  };

  $(document).on("click", ".naccs .menu div", function () {
    var numberIndex = $(this).index();

    if (!$(this).is("active")) {
      $(".naccs .menu div").removeClass("active");
      $(".naccs ul li").removeClass("active");

      $(this).addClass("active");
      $(".naccs ul").find("li:eq(" + numberIndex + ")").addClass("active");

      var listItemHeight = $(".naccs ul")
        .find("li:eq(" + numberIndex + ")")
        .innerHeight();
      $(".naccs ul").height(listItemHeight + "px");
    }
  });

  // Update height on load and resize to fix layout breaking on wide screens
  $(window).on('load resize', function () {
    updateNaccsHeight();
  });



  $('.owl-listing').owlCarousel({
    items: 1,
    loop: true,
    dots: true,
    nav: false,
    autoplay: true,
    margin: 30,
    responsive: {
      0: {
        items: 1
      },
      600: {
        items: 1
      },
      1000: {
        items: 1
      },
      1600: {
        items: 1
      }
    }
  })


  // Menu Dropdown Toggle
  if ($('.menu-trigger').length) {
    $(".menu-trigger").on('click', function () {
      $(this).toggleClass('active');
      $('.header-area .nav').slideToggle(200);
    });
  }


  // Page loading animation
  $(window).on('load', function () {

    $('#js-preloader').addClass('loaded');

  });








  // Generate star ratings dynamically
  function renderStars() {
    $('.rate').each(function () {
      var rating = parseFloat($(this).attr('data-rating'));
      var reviewCount = $(this).attr('data-reviews');

      if (isNaN(rating)) return; // Skip if no valid rating data

      var html = '';
      for (var i = 1; i <= 5; i++) {
        if (rating >= i) {
          html += '<li><i class="fa fa-star"></i></li>'; // Full star
        } else if (rating >= i - 0.5) {
          html += '<li><i class="fa fa-star-half-o"></i></li>'; // Half star
        } else {
          html += '<li><i class="fa fa-star-o"></i></li>'; // Empty star
        }
      }

      if (reviewCount) {
        html += '<li>(' + reviewCount + ') Đánh giá</li>';
      }

      $(this).html(html);
    });
  }

  // Run on load
  renderStars();

})(window.jQuery);
// Modal functions
function showLogin() {
  document.getElementById('loginModal').classList.add('active');
}

function closeLogin() {
  document.getElementById('loginModal').classList.remove('active');
}

function showRegister() {
  document.getElementById('registerModal').classList.add('active');
}

function closeRegister() {
  document.getElementById('registerModal').classList.remove('active');
}

function switchToRegister() {
  closeLogin();
  showRegister();
}

function switchToLogin() {
  closeRegister();
  showLogin();
}

// Close modal when clicking outside
window.onclick = function (event) {
  const loginModal = document.getElementById('loginModal');
  const registerModal = document.getElementById('registerModal');
  if (event.target === loginModal) {
    closeLogin();
  }
  if (event.target === registerModal) {
    closeRegister();
  }
}

// Handle login
function handleLogin(event) {
  event.preventDefault();
  // const email = document.getElementById('loginEmail').value;
  // const password = document.getElementById('loginPassword').value;
  alert('�ang nh?p th�nh c�ng!');
  closeLogin();
}

// Handle register
function handleRegister(event) {
  event.preventDefault();
  const password = document.getElementById('registerPassword').value;
  const confirmPassword = document.getElementById('registerConfirmPassword').value;

  if (password !== confirmPassword) {
    alert('M?t kh?u x�c nh?n kh�ng kh?p!');
    return;
  }
  alert('�ang k� th�nh c�ng!');
  closeRegister();
}

// Company Details Modal Functions
function openCompanyModal(element) {
  var name = element.getAttribute('data-name');
  var image = element.getAttribute('data-image');
  var salary = element.getAttribute('data-salary');
  var jobs = element.getAttribute('data-jobs');
  var desc = element.getAttribute('data-desc');
  var rating = element.getAttribute('data-rating');
  var reviews = element.getAttribute('data-reviews');

  if (document.getElementById('modalCompanyName')) {
    document.getElementById('modalCompanyName').textContent = name;
    document.getElementById('modalCompanyImage').src = image;
    document.getElementById('modalCompanySalary').textContent = salary;
    document.getElementById('modalCompanyJobs').textContent = jobs;
    document.getElementById('modalCompanyDesc').textContent = desc;
    document.getElementById('modalCompanyReviews').textContent = '(' + reviews + ') Đánh giá từ nhân viên';

    // Render Stars in Modal
    var starsHtml = '';
    for (var i = 1; i <= 5; i++) {
      if (rating >= i) {
        starsHtml += '<li><i class="fa fa-star"></i></li>';
      } else if (rating >= i - 0.5) {
        starsHtml += '<li><i class="fa fa-star-half-o"></i></li>';
      } else {
        starsHtml += '<li><i class="fa fa-star-o"></i></li>';
      }
    }
    document.getElementById('modalCompanyRating').innerHTML = starsHtml;

    document.getElementById('companyModalOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeCompanyModal(event) {
  // If event is provided (click), checks if clicked on overlay or close button
  if (event) {
    if (event.target !== document.getElementById('companyModalOverlay') && !event.target.classList.contains('company-modal-close')) {
      return;
    }
  }
  document.getElementById('companyModalOverlay').classList.remove('active');
  document.body.style.overflow = 'auto';
}

