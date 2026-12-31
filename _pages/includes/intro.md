<header class="wz-intro">
  <p class="wz-kicker">Earth observation · Remote sensing</p>
  <h1>Wenpeng Zhao <span lang="zh">赵文鹏</span></h1>
  <p>I am a PhD candidate at Nanjing University. I use satellite imagery to map agricultural fields and track how land cover changes over time.</p>
  <p>My research asks how we can trace individual field boundaries across large regions when detailed maps are scarce. I combine weak supervision and foundation models to learn from coarse labels, and use satellite time series to identify when and where changes occur.</p>
</header>
<h2 id="research">Research highlights</h2>
<div class="wz-feature">
  <a href="images/wspe.jpg"><img src="images/wspe.jpg" alt="WSPE workflow from coarse labels to parcel boundaries" width="1100" height="1368"></a>
  <div>
    <p class="wz-kicker">Agricultural mapping · 2026</p>
    <h3>From 10 m labels to 0.5 m field boundaries</h3>
    <p>WSPE uses coarse maps to guide field delineation in very high resolution images. It combines TabPFN and SAM 2 to generate training labels, then corrects noisy labels before training a boundary detection network.</p>
    <p>We evaluated the method across nine agricultural zones in China and on the AI4Boundaries and FGFD datasets.</p>
    <a href="https://doi.org/10.1016/j.isprsjprs.2026.01.030">Read the paper</a> · <a href="https://github.com/zhaowenpeng/WSPE">WSPE on GitHub</a>
  </div>
</div>
