const PROFILE = {
  name: 'Dila',
  birthMonth: 9, // October (0-indexed)
  birthDay: 22,
};

const appState = {
  hasStartedSlides: false,
};

function playMusic() {
  const music = document.getElementById('background-music');
  if (music) {
    music.play().catch(() => {
      // ignored: autoplay can be blocked until user interaction
    });
  }
}

function pauseMusic() {
  const music = document.getElementById('background-music');
  if (music) music.pause();
}

function getNextBirthday(month, day) {
  const now = new Date();
  const thisYearBirthday = new Date(now.getFullYear(), month, day, 0, 0, 0, 0);
  if (thisYearBirthday.getTime() > now.getTime()) {
    return thisYearBirthday;
  }
  return new Date(now.getFullYear() + 1, month, day, 0, 0, 0, 0);
}

function formatTargetDate(dateObj) {
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(dateObj);
}

function setupControls() {
  const musicToggle = document.getElementById('music-toggle');
  const restartBtn = document.getElementById('restart-story');

  if (musicToggle) {
    musicToggle.addEventListener('click', function () {
      const music = document.getElementById('background-music');
      if (!music) return;

      if (music.paused) {
        playMusic();
        musicToggle.textContent = 'Pause Musik';
      } else {
        pauseMusic();
        musicToggle.textContent = 'Play Musik';
      }
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener('click', function () {
      window.location.reload();
    });
  }
}

window.addEventListener('DOMContentLoaded', function () {
  playMusic();
  setupControls();

  const ticker = document.getElementById('ticker');
  if (ticker) ticker.classList.remove('d-none');

  const nameNode = document.getElementById('name');
  if (nameNode) nameNode.textContent = PROFILE.name;

  const targetDate = getNextBirthday(PROFILE.birthMonth, PROFILE.birthDay);
  const targetInfo = document.getElementById('target-date');
  if (targetInfo) {
    targetInfo.textContent = `Menuju ${formatTargetDate(targetDate)}`;
  }

  startCountdown(targetDate);
});

document.body.addEventListener('click', function onFirstClick() {
  playMusic();
  document.body.removeEventListener('click', onFirstClick);
}, { once: true });

const timer = document.getElementById('timer');
const second = 1000;
const minute = second * 60;
const hour = minute * 60;
const day = hour * 24;
let countdownInterval = null;

function startCountdown(targetDate) {
  const targetTs = targetDate.getTime();

  countdownInterval = setInterval(function () {
    const now = new Date().getTime();
    const distance = targetTs - now;

    document.getElementById('days').innerText = Math.max(0, Math.floor(distance / day));
    document.getElementById('hours').innerText = Math.max(0, Math.floor((distance % day) / hour));
    document.getElementById('minutes').innerText = Math.max(0, Math.floor((distance % hour) / minute));
    document.getElementById('seconds').innerText = Math.max(0, Math.floor((distance % minute) / second));

    if (distance <= 0 && !appState.hasStartedSlides) {
      appState.hasStartedSlides = true;
      timer.classList.add('d-none');
      confetti();
      clearInterval(countdownInterval);
      _slideSatu();
    }
  }, second);
}

const _slideSatu = function () {
  const tap = document.getElementById('tap');
  const slideSatu = document.getElementById('slideSatu');
  slideSatu.classList.remove('d-none');
  setTimeout(function () {
    tap.classList.remove('d-none');
    document.body.addEventListener('click', function nextFromSatu() {
      _slideDua();
    }, { once: true });
  }, 7000);
};

const _slideDua = function () {
  const slideSatu = document.getElementById('slideSatu');
  const tap = document.getElementById('tap');
  const slideDua = document.getElementById('slideDua');

  setTimeout(function () {
    slideSatu.classList.replace('animate__slideInDown', 'animate__backOutDown');
    tap.classList.add('d-none');
    setTimeout(function () {
      slideSatu.classList.add('d-none');
    }, 1000);
  }, 1000);

  slideDua.classList.remove('d-none');
  setTimeout(function () {
    tap.classList.remove('d-none');
    document.body.addEventListener('click', function nextFromDua() {
      slideDua.classList.replace('animate__zoomInDown', 'animate__fadeOutLeft');
      slideDua.classList.remove('animate__delay-2s', 'animate__slow');
      tap.classList.add('d-none');
      setTimeout(function () {
        slideDua.remove();
        _slideEmpat();
      }, 1000);
    }, { once: true });
  }, 40000);
};

function getRandomPosition(element) {
  const x = document.body.offsetHeight - element.clientHeight;
  const y = document.body.offsetWidth - element.clientWidth;
  const randomX = Math.floor(Math.random() * Math.max(1, x));
  const randomY = Math.floor(Math.random() * Math.max(1, y));
  return [randomX, randomY];
}

const _slideEmpat = function () {
  const slideEmpat = document.getElementById('slideEmpat');
  const gakBtn = document.getElementById('gak');
  const sukaBtn = document.getElementById('suka');
  slideEmpat.classList.remove('d-none');

  if (gakBtn) {
    gakBtn.addEventListener('click', function () {
      const xy = getRandomPosition(slideEmpat);
      slideEmpat.style.top = xy[0] + 'px';
      slideEmpat.style.left = xy[1] + 'px';
    });
  }

  if (sukaBtn) {
    sukaBtn.disabled = false;
    sukaBtn.classList.remove('disabled');
    sukaBtn.title = '';
    sukaBtn.addEventListener('click', function () {
      slideEmpat.classList.replace('animate__fadeInDown', 'animate__bounceOut');
      slideEmpat.classList.remove('animate__delay-2s');
      setTimeout(function () {
        slideEmpat.remove();
        setTimeout(() => {
          _slideLima();
        }, 500);
      }, 1000);
    }, { once: true });
  }
};

const _slideLima = function () {
  const slideLima = document.getElementById('slideLima');
  slideLima.classList.remove('d-none');
  const trims = document.getElementById('trims');

  setTimeout(() => {
    trims.classList.remove('d-none');
  }, 1000);

  slideLima.addEventListener('animationend', () => {
    slideLima.classList.add('animate__delay-3s');
    slideLima.classList.replace('animate__bounceIn', 'animate__fadeOut');
    trims.classList.add('animate__animated', 'animate__fadeOut', 'animate__delay-3s');
    setTimeout(() => {
      trims.remove();
      setTimeout(() => {
        slideLima.remove();
        _slideEnam();
      }, 1000);
    }, 6000);
  }, { once: true });
};

const _slideEnam = function () {
  const slideEnam = document.getElementById('slideEnam');
  const final = document.getElementById('final-message');
  const checkAndShowFinal = function () {
    if (final) {
      final.classList.remove('d-none');
      const ticker = document.getElementById('ticker');
      if (ticker) ticker.classList.add('d-none');
    }
  };
  if (slideEnam) {
    slideEnam.classList.remove('d-none');
    slideEnam.addEventListener('animationend', function handler() {
      checkAndShowFinal();
      slideEnam.removeEventListener('animationend', handler);
    });
    setTimeout(checkAndShowFinal, 3000);
  } else {
    setTimeout(checkAndShowFinal, 1000);
  }
};

new TypeIt('#teks1', {
  strings: [
    'haloo dila, cie ulang tahun yang ke 20 to?',
    'hebat bisa sampai sejauh ini, bagaimana kabarmu mudah-mudahan segala hal yang kita pendam sendiri dapat segera berlalu dan semakin bersinar ki, canggung weh, alay to ini alay bgt haha',
    ' ',
    'nanti kita tra ketemu lagi eh, makasih sekaliii ini sekalian pesan perpisahan ku kapa, tapi kalau ada harapan sekecil apapun bakal ku kejar.',
    ' ',
    'ku doakan ki panjang umur sehat selalu dan terutama selamat ultah ke 20 nyaa 🎂',
  ],
  startDelay: 2000,
  speed: 75,
  waitUntilVisible: true,
}).go();

new TypeIt('#trims', {
  strings: ['Terimakasih.'],
  startDelay: 2000,
  speed: 150,
  loop: false,
  waitUntilVisible: true,
}).go();

'use strict';

var onlyOnKonami = false;

function confetti() {
  // Globals
  var $window = $(window),
    random = Math.random,
    cos = Math.cos,
    sin = Math.sin,
    PI = Math.PI,
    PI2 = PI * 2,
    timer = undefined,
    frame = undefined,
    confetti = [];

  var runFor = 2000;
  var isRunning = true;

  setTimeout(() => {
    isRunning = false;
  }, runFor);

  // Settings
  var konami = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65],
    pointer = 0;

  var particles = 150,
    spread = 20,
    sizeMin = 5,
    sizeMax = 12 - sizeMin,
    eccentricity = 10,
    deviation = 100,
    dxThetaMin = -.1,
    dxThetaMax = -dxThetaMin - dxThetaMin,
    dyMin = .13,
    dyMax = .18,
    dThetaMin = .4,
    dThetaMax = .7 - dThetaMin;

  var colorThemes = [
    function () {
      return color(200 * random() | 0, 200 * random() | 0, 200 * random() | 0);
    },
    function () {
      var black = 200 * random() | 0;
      return color(200, black, black);
    },
    function () {
      var black = 200 * random() | 0;
      return color(black, 200, black);
    },
    function () {
      var black = 200 * random() | 0;
      return color(black, black, 200);
    },
    function () {
      return color(200, 100, 200 * random() | 0);
    },
    function () {
      return color(100, 200, 200 * random() | 0);
    },
    function () {
      var black = 256 * random() | 0;
      return color(black, black, black);
    },
    function () {
      return colorThemes[random() < .5 ? 1 : 2]();
    },
    function () {
      return colorThemes[random() < .5 ? 3 : 5]();
    },
    function () {
      return colorThemes[random() < .5 ? 2 : 4]();
    }
  ];

  function color(r, g, b) {
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  function interpolation(a, b, t) {
    return (1 - cos(PI * t)) / 2 * (b - a) + a;
  }

  var radius = 1 / eccentricity,
    radius2 = radius + radius;

  function createPoisson() {
    var domain = [radius, 1 - radius],
      measure = 1 - radius2,
      spline = [0, 1];

    while (measure) {
      var dart = measure * random(),
        i, l, interval, a, b, c, d;

      for (i = 0, l = domain.length, measure = 0; i < l; i += 2) {
        a = domain[i],
          b = domain[i + 1],
          interval = b - a;
        if (dart < measure + interval) {
          spline.push(dart + a - measure);
          break;
        }
        measure += interval;
      }
      c = spline[spline.length - 1] - radius;
      d = spline[spline.length - 1] + radius;

      for (i = domain.length - 1; i > 0; i -= 2) {
        l = i - 1;
        a = domain[l];
        b = domain[i];
        if (a >= c && a < d)
          if (b > d) domain[l] = d;
          else domain.splice(l, 2);
        else if (a < c && b > c)
          if (b <= d) domain[i] = c;
          else domain.splice(i, 0, c, d);
      }

      for (i = 0, l = domain.length, measure = 0; i < l; i += 2)
        measure += domain[i + 1] - domain[i];
    }

    return spline.sort();
  }

  var container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.top = '0';
  container.style.left = '0';
  container.style.width = '100%';
  container.style.height = '0';
  container.style.overflow = 'visible';
  container.style.zIndex = '9999';

  function Confetto(theme) {
    this.frame = 0;
    this.outer = document.createElement('div');
    this.inner = document.createElement('div');
    this.outer.appendChild(this.inner);

    var outerStyle = this.outer.style,
      innerStyle = this.inner.style;
    outerStyle.position = 'absolute';
    outerStyle.width = (sizeMin + sizeMax * random()) + 'px';
    outerStyle.height = (sizeMin + sizeMax * random()) + 'px';
    innerStyle.width = '100%';
    innerStyle.height = '100%';
    innerStyle.backgroundColor = theme();

    outerStyle.perspective = '50px';
    outerStyle.transform = 'rotate(' + (360 * random()) + 'deg)';

    this.axis = 'rotate3D(' +
      interpolation(random(), 1, .66) + ',' +
      interpolation(random(), 1, .66) + ',0,';
    this.theta = 360 * random();
    this.dTheta = dThetaMin + dThetaMax * random();
    innerStyle.transform = this.axis + this.theta + 'deg)';

    this.x = $window.width() * random();
    this.y = -deviation;
    this.dx = sin(dxThetaMin + dxThetaMax * random());
    this.dy = dyMin + dyMax * random();
    outerStyle.left = this.x + 'px';
    outerStyle.top = this.y + 'px';

    this.splineX = createPoisson();
    this.splineY = [];
    for (var i = 1, l = this.splineX.length - 1; i < l; ++i)
      this.splineY[i] = deviation * random();
    this.splineY[0] = this.splineY[l] = deviation * random();

    this.update = function (height, delta) {
      this.frame += delta;
      this.x += this.dx * delta;
      this.y += this.dy * delta;
      this.theta += this.dTheta * delta;

      var phi = this.frame % 7777 / 7777,
        i = 0,
        j = 1;
      while (phi >= this.splineX[j]) i = j++;
      var rho = interpolation(
        this.splineY[i],
        this.splineY[j],
        (phi - this.splineX[i]) / (this.splineX[j] - this.splineX[i])
      );
      phi *= PI2;

      outerStyle.left = this.x + rho * cos(phi) + 'px';
      outerStyle.top = this.y + rho * sin(phi) + 'px';
      innerStyle.transform = this.axis + this.theta + 'deg)';
      return this.y > height + deviation;
    };
  }

  function poof() {
    if (!frame) {
      document.body.appendChild(container);

      var theme = colorThemes[onlyOnKonami ? colorThemes.length * random() | 0 : 0],
        count = 0;

      (function addConfetto() {
        if (isRunning) {
          var confetto = new Confetto(theme);
          confetti.push(confetto);
          container.appendChild(confetto.outer);
          timer = setTimeout(addConfetto, spread * random());
        }
      })(0);

      var prev = undefined;
      requestAnimationFrame(function loop(timestamp) {
        var delta = prev ? timestamp - prev : 0;
        prev = timestamp;
        var height = $window.height();

        for (var i = confetti.length - 1; i >= 0; --i) {
          if (confetti[i].update(height, delta)) {
            container.removeChild(confetti[i].outer);
            confetti.splice(i, 1);
          }
        }

        if (timer || confetti.length)
          return frame = requestAnimationFrame(loop);

        document.body.removeChild(container);
        frame = undefined;
      });
    }
  }

  poof();
}
