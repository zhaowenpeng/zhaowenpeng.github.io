<header class="wz-intro">
  <p class="wz-kicker">Earth observation · Remote sensing</p>
  <h1>Wenpeng Zhao <span lang="zh">赵文鹏</span></h1>
  <p>I am a PhD student in Geography at the School of Geography and Ocean Science, Nanjing University, advised by Prof. Peijun Du.</p>
  <p>I use satellite imagery to study agriculture at the scale of individual fields. My research focuses on three questions. Where does each field begin and end? What crop is growing there? How often is the field cultivated or left fallow?</p>
  <p>My earlier work at Lanzhou University focused on land cover change and the effects of human and natural disturbances on ecosystem services in the Qilian Mountains.</p>
</header>
<h2 id="research">Research highlights</h2>
<h3>Crop classification and fallow field detection</h3>
<p>Since September 2025, I have been working on ways to identify crops and track cultivation intensity across large areas. I use Landsat time series to study fallow periods and farmland abandonment, and investigate how smaller models can learn from time series foundation models.</p>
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

<h3>Tracking land cover change with Landsat</h3>
<p>For my master’s thesis, I combined CCDC and BEAST to detect abrupt changes and longer trends in satellite observations. I then used temporal features from CCDC to train a DeepLabV3+ model that maps land cover across multiple years using training data from a single period.</p>
<p><a href="https://doi.org/10.1016/j.jag.2024.104222">Read the study</a> · <a href="https://github.com/zhaowenpeng/CCDC-BEAST-DEEPLABV3PLUS">Project on GitHub</a></p>
