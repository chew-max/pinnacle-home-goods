document.addEventListener("DOMContentLoaded", function () {

  const CART_STORAGE_KEY = "jekyllCommerceCart";
  const MAX_QUANTITY =
  Number(
    window.JekyllCommerceConfig?.maxQuantity
  ) || 10;

  /* =======================================================
     Helpers
     ======================================================= */

  const LEGACY_CART_IMAGES = Object.freeze({"/assets/images/products/backyard-athletics-001/back.jpg":"/assets/images/products/backyard-athletics-001/back.webp","/assets/images/products/backyard-athletics-001/front.jpg":"/assets/images/products/backyard-athletics-001/front.webp","/assets/images/products/backyard-athletics-001/side.jpg":"/assets/images/products/backyard-athletics-001/side.webp","/assets/images/products/backyard-athletics-002/blue-back.jpg":"/assets/images/products/backyard-athletics-002/blue-back.webp","/assets/images/products/backyard-athletics-002/blue-front.jpg":"/assets/images/products/backyard-athletics-002/blue-front.webp","/assets/images/products/backyard-athletics-002/citron-back.jpg":"/assets/images/products/backyard-athletics-002/citron-back.webp","/assets/images/products/backyard-athletics-002/citron-front.jpg":"/assets/images/products/backyard-athletics-002/citron-front.webp","/assets/images/products/backyard-athletics-002/white-back.jpg":"/assets/images/products/backyard-athletics-002/white-back.webp","/assets/images/products/backyard-athletics-002/white-front.jpg":"/assets/images/products/backyard-athletics-002/white-front.webp","/assets/images/products/backyard-athletics-003/back.jpg":"/assets/images/products/backyard-athletics-003/back.webp","/assets/images/products/backyard-athletics-003/context.jpg":"/assets/images/products/backyard-athletics-003/context.webp","/assets/images/products/backyard-athletics-003/front.jpg":"/assets/images/products/backyard-athletics-003/front.webp","/assets/images/products/backyard-athletics-003/side.jpg":"/assets/images/products/backyard-athletics-003/side.webp","/assets/images/products/backyard-beyond-001/white-back.jpg":"/assets/images/products/backyard-beyond-001/white-back.webp","/assets/images/products/backyard-beyond-001/white-front.jpg":"/assets/images/products/backyard-beyond-001/white-front.webp","/assets/images/products/backyard-beyond-001/white-front2.jpg":"/assets/images/products/backyard-beyond-001/white-front2.webp","/assets/images/products/backyard-beyond-002/black-back.jpg":"/assets/images/products/backyard-beyond-002/black-back.webp","/assets/images/products/backyard-beyond-002/black-front.jpg":"/assets/images/products/backyard-beyond-002/black-front.webp","/assets/images/products/backyard-beyond-mug-001/black-context1.jpg":"/assets/images/products/backyard-beyond-mug-001/black-context1.webp","/assets/images/products/backyard-beyond-mug-001/black-context2.jpg":"/assets/images/products/backyard-beyond-mug-001/black-context2.webp","/assets/images/products/backyard-beyond-mug-001/black-front.jpg":"/assets/images/products/backyard-beyond-mug-001/black-front.webp","/assets/images/products/backyard-beyond-mug-001/black-left.jpg":"/assets/images/products/backyard-beyond-mug-001/black-left.webp","/assets/images/products/backyard-beyond-mug-002/black-context1.jpg":"/assets/images/products/backyard-beyond-mug-002/black-context1.webp","/assets/images/products/backyard-beyond-mug-002/black-context2.jpg":"/assets/images/products/backyard-beyond-mug-002/black-context2.webp","/assets/images/products/backyard-beyond-mug-002/black-front-cold.jpg":"/assets/images/products/backyard-beyond-mug-002/black-front-cold.webp","/assets/images/products/backyard-beyond-mug-002/black-front.jpg":"/assets/images/products/backyard-beyond-mug-002/black-front.webp","/assets/images/products/backyard-beyond-mug-002/black-left.jpg":"/assets/images/products/backyard-beyond-mug-002/black-left.webp","/assets/images/products/honey-do-apron-001/sahara-front.jpg":"/assets/images/products/honey-do-apron-001/sahara-front.webp","/assets/images/products/honey-do-apron-001/white-front.jpg":"/assets/images/products/honey-do-apron-001/white-front.webp","/assets/images/products/honey-do-apron-002/sahara-front.jpg":"/assets/images/products/honey-do-apron-002/sahara-front.webp","/assets/images/products/honey-do-apron-002/white-front.jpg":"/assets/images/products/honey-do-apron-002/white-front.webp","/assets/images/products/honey-do-apron-003/black-front.jpg":"/assets/images/products/honey-do-apron-003/black-front.webp","/assets/images/products/honey-do-apron-003/blue-front.jpg":"/assets/images/products/honey-do-apron-003/blue-front.webp","/assets/images/products/honey-do-apron-003/brown-front.jpg":"/assets/images/products/honey-do-apron-003/brown-front.webp","/assets/images/products/honey-do-apron-003/red-front.jpg":"/assets/images/products/honey-do-apron-003/red-front.webp","/assets/images/products/honey-do-apron-003/white-front.jpg":"/assets/images/products/honey-do-apron-003/white-front.webp","/assets/images/products/honey-do-apron-004/black-front.jpg":"/assets/images/products/honey-do-apron-004/black-front.webp","/assets/images/products/honey-do-apron-004/blue-front.jpg":"/assets/images/products/honey-do-apron-004/blue-front.webp","/assets/images/products/honey-do-apron-004/red-front.jpg":"/assets/images/products/honey-do-apron-004/red-front.webp","/assets/images/products/honey-do-apron-004/white-front.jpg":"/assets/images/products/honey-do-apron-004/white-front.webp","/assets/images/products/honey-do-hat-001/back.jpg":"/assets/images/products/honey-do-hat-001/back.webp","/assets/images/products/honey-do-hat-001/back2.jpg":"/assets/images/products/honey-do-hat-001/back2.webp","/assets/images/products/honey-do-hat-001/front.jpg":"/assets/images/products/honey-do-hat-001/front.webp","/assets/images/products/honey-do-hat-001/front2.jpg":"/assets/images/products/honey-do-hat-001/front2.webp","/assets/images/products/honey-do-hat-001/left.jpg":"/assets/images/products/honey-do-hat-001/left.webp","/assets/images/products/honey-do-hat-001/left2.jpg":"/assets/images/products/honey-do-hat-001/left2.webp","/assets/images/products/honey-do-hat-002/black-khaki-front.jpg":"/assets/images/products/honey-do-hat-002/black-khaki-front.webp","/assets/images/products/honey-do-hat-002/khaki-black-front.jpg":"/assets/images/products/honey-do-hat-002/khaki-black-front.webp","/assets/images/products/honey-do-hat-002/khaki-green-front.jpg":"/assets/images/products/honey-do-hat-002/khaki-green-front.webp","/assets/images/products/honey-do-hat-002/white-front.jpg":"/assets/images/products/honey-do-hat-002/white-front.webp","/assets/images/products/honey-do-hero-001/back.jpg":"/assets/images/products/shared/back-e4fc98304f12.webp","/assets/images/products/honey-do-hero-001/black-back.jpg":"/assets/images/products/shared/black-back-1652fd809b05.webp","/assets/images/products/honey-do-hero-001/black-front.jpg":"/assets/images/products/honey-do-hero-001/black-front.webp","/assets/images/products/honey-do-hero-001/brick-back.jpg":"/assets/images/products/honey-do-hero-001/brick-back.webp","/assets/images/products/honey-do-hero-001/brick-front.jpg":"/assets/images/products/honey-do-hero-001/brick-front.webp","/assets/images/products/honey-do-hero-001/espresso-back.jpg":"/assets/images/products/shared/espresso-back-9a95f860552d.webp","/assets/images/products/honey-do-hero-001/espresso-front.jpg":"/assets/images/products/honey-do-hero-001/espresso-front.webp","/assets/images/products/honey-do-hero-001/front.jpg":"/assets/images/products/honey-do-hero-001/front.webp","/assets/images/products/honey-do-hero-001/graphite-back.jpg":"/assets/images/products/shared/graphite-back-6d82ed2ca69f.webp","/assets/images/products/honey-do-hero-001/graphite-front.jpg":"/assets/images/products/honey-do-hero-001/graphite-front.webp","/assets/images/products/honey-do-hero-001/hemp-back.jpg":"/assets/images/products/shared/hemp-back-e22bc5a4c417.webp","/assets/images/products/honey-do-hero-001/hemp-front.jpg":"/assets/images/products/honey-do-hero-001/hemp-front.webp","/assets/images/products/honey-do-hero-001/island-back.jpg":"/assets/images/products/honey-do-hero-001/island-back.webp","/assets/images/products/honey-do-hero-001/island-front.jpg":"/assets/images/products/honey-do-hero-001/island-front.webp","/assets/images/products/honey-do-hero-001/ivory-back.jpg":"/assets/images/products/honey-do-hero-001/ivory-back.webp","/assets/images/products/honey-do-hero-001/ivory-front.jpg":"/assets/images/products/honey-do-hero-001/ivory-front.webp","/assets/images/products/honey-do-hero-001/khaki-back.jpg":"/assets/images/products/shared/khaki-back-8a1c9b54c8cf.webp","/assets/images/products/honey-do-hero-001/khaki-front.jpg":"/assets/images/products/honey-do-hero-001/khaki-front.webp","/assets/images/products/honey-do-hero-001/mustard-back.jpg":"/assets/images/products/honey-do-hero-001/mustard-back.webp","/assets/images/products/honey-do-hero-001/mustard-front.jpg":"/assets/images/products/honey-do-hero-001/mustard-front.webp","/assets/images/products/honey-do-hero-001/navy-back.jpg":"/assets/images/products/honey-do-hero-001/navy-back.webp","/assets/images/products/honey-do-hero-001/navy-front.jpg":"/assets/images/products/honey-do-hero-001/navy-front.webp","/assets/images/products/honey-do-hero-001/navy2-back.jpg":"/assets/images/products/honey-do-hero-001/navy2-back.webp","/assets/images/products/honey-do-hero-001/navy2-front.jpg":"/assets/images/products/honey-do-hero-001/navy2-front.webp","/assets/images/products/honey-do-hero-001/orange-back.jpg":"/assets/images/products/honey-do-hero-001/orange-back.webp","/assets/images/products/honey-do-hero-001/orange-front.jpg":"/assets/images/products/honey-do-hero-001/orange-front.webp","/assets/images/products/honey-do-hero-001/paprika-back.jpg":"/assets/images/products/shared/paprika-back-6bb487abe5b5.webp","/assets/images/products/honey-do-hero-001/paprika-front.jpg":"/assets/images/products/honey-do-hero-001/paprika-front.webp","/assets/images/products/honey-do-hero-001/pepper-back.jpg":"/assets/images/products/shared/pepper-back-212f6ad9355a.webp","/assets/images/products/honey-do-hero-001/pepper-front.jpg":"/assets/images/products/honey-do-hero-001/pepper-front.webp","/assets/images/products/honey-do-hero-001/promo-image.png":"/assets/images/products/honey-do-hero-001/promo-image.webp","/assets/images/products/honey-do-hero-001/sage-back.jpg":"/assets/images/products/shared/sage-back-528971b8213d.webp","/assets/images/products/honey-do-hero-001/sage-front.jpg":"/assets/images/products/honey-do-hero-001/sage-front.webp","/assets/images/products/honey-do-hero-001/salmon-back.jpg":"/assets/images/products/honey-do-hero-001/salmon-back.webp","/assets/images/products/honey-do-hero-001/salmon-front.jpg":"/assets/images/products/honey-do-hero-001/salmon-front.webp","/assets/images/products/honey-do-hero-001/spruce-back.jpg":"/assets/images/products/shared/spruce-back-4ca0ba11c2ca.webp","/assets/images/products/honey-do-hero-001/spruce-front.jpg":"/assets/images/products/honey-do-hero-001/spruce-front.webp","/assets/images/products/honey-do-hero-001/white-folded.jpg":"/assets/images/products/honey-do-hero-001/white-folded.webp","/assets/images/products/honey-do-hero-001/white-folded2.jpg":"/assets/images/products/honey-do-hero-001/white-folded2.webp","/assets/images/products/honey-do-hero-002/grayscale-graphite-back.jpg":"/assets/images/products/shared/grayscale-graphite-back-00dc85e9738b.webp","/assets/images/products/honey-do-hero-002/grayscale-graphite-front.jpg":"/assets/images/products/honey-do-hero-002/grayscale-graphite-front.webp","/assets/images/products/honey-do-hero-002/grayscale-graphite-tag.jpg":"/assets/images/products/honey-do-hero-002/grayscale-graphite-tag.webp","/assets/images/products/honey-do-hero-002/grayscale-green-back.jpg":"/assets/images/products/shared/grayscale-green-back-03144975eabc.webp","/assets/images/products/honey-do-hero-002/grayscale-green-front.jpg":"/assets/images/products/honey-do-hero-002/grayscale-green-front.webp","/assets/images/products/honey-do-hero-002/grayscale-green-tag.jpg":"/assets/images/products/honey-do-hero-002/grayscale-green-tag.webp","/assets/images/products/honey-do-hero-002/grayscale-grey-back.jpg":"/assets/images/products/shared/grayscale-grey-back-94a0fc98d866.webp","/assets/images/products/honey-do-hero-002/grayscale-grey-front.jpg":"/assets/images/products/honey-do-hero-002/grayscale-grey-front.webp","/assets/images/products/honey-do-hero-002/grayscale-white-back.jpg":"/assets/images/products/shared/grayscale-white-back-996a35f80087.webp","/assets/images/products/honey-do-hero-002/grayscale-white-front.jpg":"/assets/images/products/honey-do-hero-002/grayscale-white-front.webp","/assets/images/products/honey-do-hero-002/grayscale-white-tag.jpg":"/assets/images/products/honey-do-hero-002/grayscale-white-tag.webp","/assets/images/products/honey-do-hero-002/promo-image.png":"/assets/images/products/honey-do-hero-002/promo-image.webp","/assets/images/products/honey-do-hero-003/granite-back.jpg":"/assets/images/products/shared/granite-back-fb4df80edd00.webp","/assets/images/products/honey-do-hero-003/granite-front.jpg":"/assets/images/products/honey-do-hero-003/granite-front.webp","/assets/images/products/honey-do-hero-003/ivory-back.jpg":"/assets/images/products/shared/ivory-back-4bf267ef2bf8.webp","/assets/images/products/honey-do-hero-003/ivory-front.jpg":"/assets/images/products/honey-do-hero-003/ivory-front.webp","/assets/images/products/honey-do-hero-003/paprika-back.jpg":"/assets/images/products/shared/paprika-back-6bb487abe5b5.webp","/assets/images/products/honey-do-hero-003/paprika-fold.jpg":"/assets/images/products/honey-do-hero-003/paprika-fold.webp","/assets/images/products/honey-do-hero-003/paprika-front.jpg":"/assets/images/products/honey-do-hero-003/paprika-front.webp","/assets/images/products/honey-do-hero-003/pepper-back.jpg":"/assets/images/products/shared/pepper-back-9a030b514123.webp","/assets/images/products/honey-do-hero-003/pepper-front.jpg":"/assets/images/products/honey-do-hero-003/pepper-front.webp","/assets/images/products/honey-do-hero-003/promo-image.png":"/assets/images/products/honey-do-hero-003/promo-image.webp","/assets/images/products/honey-do-hero-003/spruce-back.jpg":"/assets/images/products/shared/spruce-back-4ca0ba11c2ca.webp","/assets/images/products/honey-do-hero-003/spruce-front.jpg":"/assets/images/products/honey-do-hero-003/spruce-front.webp","/assets/images/products/honey-do-hero-003/white-back.jpg":"/assets/images/products/shared/white-back-7345655a4505.webp","/assets/images/products/honey-do-hero-003/white-front.jpg":"/assets/images/products/honey-do-hero-003/white-front.webp","/assets/images/products/honey-do-hero-004/black-back.jpg":"/assets/images/products/shared/black-back-f96ea32404e6.webp","/assets/images/products/honey-do-hero-004/black-front.jpg":"/assets/images/products/honey-do-hero-004/black-front.webp","/assets/images/products/honey-do-hero-004/graphite-back.jpg":"/assets/images/products/shared/graphite-back-f1eba1cfcba5.webp","/assets/images/products/honey-do-hero-004/graphite-front.jpg":"/assets/images/products/honey-do-hero-004/graphite-front.webp","/assets/images/products/honey-do-hero-004/green-back.jpg":"/assets/images/products/shared/green-back-060593f1be6c.webp","/assets/images/products/honey-do-hero-004/green-front.jpg":"/assets/images/products/honey-do-hero-004/green-front.webp","/assets/images/products/honey-do-hero-004/grey-back.jpg":"/assets/images/products/shared/grey-back-57939ff1340a.webp","/assets/images/products/honey-do-hero-004/grey-front.jpg":"/assets/images/products/honey-do-hero-004/grey-front.webp","/assets/images/products/honey-do-hero-004/heather-back.jpg":"/assets/images/products/shared/heather-back-f85555129a56.webp","/assets/images/products/honey-do-hero-004/heather-front.jpg":"/assets/images/products/honey-do-hero-004/heather-front.webp","/assets/images/products/honey-do-hero-004/white-back.jpg":"/assets/images/products/shared/white-back-05d6cfb2bb53.webp","/assets/images/products/honey-do-hero-004/white-front.jpg":"/assets/images/products/honey-do-hero-004/white-front.webp","/assets/images/products/honey-do-hero-004/white-tag.jpg":"/assets/images/products/honey-do-hero-004/white-tag.webp","/assets/images/products/honey-do-hero-005/granite-back.jpg":"/assets/images/products/shared/granite-back-fb4df80edd00.webp","/assets/images/products/honey-do-hero-005/granite-front.jpg":"/assets/images/products/honey-do-hero-005/granite-front.webp","/assets/images/products/honey-do-hero-005/graphite-back.jpg":"/assets/images/products/shared/graphite-back-6d82ed2ca69f.webp","/assets/images/products/honey-do-hero-005/graphite-front.jpg":"/assets/images/products/honey-do-hero-005/graphite-front.webp","/assets/images/products/honey-do-hero-005/grey-back.jpg":"/assets/images/products/shared/grey-back-2f62bbf83043.webp","/assets/images/products/honey-do-hero-005/grey-front.jpg":"/assets/images/products/honey-do-hero-005/grey-front.webp","/assets/images/products/honey-do-hero-005/hemp-back.jpg":"/assets/images/products/shared/hemp-back-e22bc5a4c417.webp","/assets/images/products/honey-do-hero-005/hemp-front.jpg":"/assets/images/products/honey-do-hero-005/hemp-front.webp","/assets/images/products/honey-do-hero-005/paprika-back.jpg":"/assets/images/products/shared/paprika-back-6bb487abe5b5.webp","/assets/images/products/honey-do-hero-005/paprika-front.jpg":"/assets/images/products/honey-do-hero-005/paprika-front.webp","/assets/images/products/honey-do-hero-005/pepper-back.jpg":"/assets/images/products/shared/pepper-back-212f6ad9355a.webp","/assets/images/products/honey-do-hero-005/pepper-front.jpg":"/assets/images/products/honey-do-hero-005/pepper-front.webp","/assets/images/products/honey-do-hero-005/promo-image.png":"/assets/images/products/honey-do-hero-005/promo-image.webp","/assets/images/products/honey-do-hero-005/sandstone-back.jpg":"/assets/images/products/shared/sandstone-back-06f98729c647.webp","/assets/images/products/honey-do-hero-005/sandstone-front.jpg":"/assets/images/products/honey-do-hero-005/sandstone-front.webp","/assets/images/products/honey-do-hero-005/white-back.jpg":"/assets/images/products/shared/white-back-7345655a4505.webp","/assets/images/products/honey-do-hero-005/white-front.jpg":"/assets/images/products/honey-do-hero-005/white-front.webp","/assets/images/products/honey-do-hero-006/black-back.jpg":"/assets/images/products/shared/black-back-f96ea32404e6.webp","/assets/images/products/honey-do-hero-006/black-front.jpg":"/assets/images/products/honey-do-hero-006/black-front.webp","/assets/images/products/honey-do-hero-006/dark-heather-back.jpg":"/assets/images/products/shared/dark-heather-back-50f8cb1e60dd.webp","/assets/images/products/honey-do-hero-006/dark-heather-front.jpg":"/assets/images/products/honey-do-hero-006/dark-heather-front.webp","/assets/images/products/honey-do-hero-006/graphite-back.jpg":"/assets/images/products/shared/graphite-back-f1eba1cfcba5.webp","/assets/images/products/honey-do-hero-006/graphite-front.jpg":"/assets/images/products/honey-do-hero-006/graphite-front.webp","/assets/images/products/honey-do-hero-006/green-back.jpg":"/assets/images/products/shared/green-back-060593f1be6c.webp","/assets/images/products/honey-do-hero-006/green-front.jpg":"/assets/images/products/honey-do-hero-006/green-front.webp","/assets/images/products/honey-do-hero-006/grey-back.jpg":"/assets/images/products/shared/grey-back-57939ff1340a.webp","/assets/images/products/honey-do-hero-006/grey-front.jpg":"/assets/images/products/honey-do-hero-006/grey-front.webp","/assets/images/products/honey-do-hero-006/heather-back.jpg":"/assets/images/products/shared/heather-back-f85555129a56.webp","/assets/images/products/honey-do-hero-006/heather-front.jpg":"/assets/images/products/honey-do-hero-006/heather-front.webp","/assets/images/products/honey-do-hero-006/white-back.jpg":"/assets/images/products/shared/white-back-05d6cfb2bb53.webp","/assets/images/products/honey-do-hero-006/white-front.jpg":"/assets/images/products/honey-do-hero-006/white-front.webp","/assets/images/products/honey-do-hero-007/black-back.jpg":"/assets/images/products/shared/black-back-1652fd809b05.webp","/assets/images/products/honey-do-hero-007/black-front.jpg":"/assets/images/products/honey-do-hero-007/black-front.webp","/assets/images/products/honey-do-hero-007/graphite-back.jpg":"/assets/images/products/shared/graphite-back-6d82ed2ca69f.webp","/assets/images/products/honey-do-hero-007/graphite-front.jpg":"/assets/images/products/honey-do-hero-007/graphite-front.webp","/assets/images/products/honey-do-hero-007/grey-back.jpg":"/assets/images/products/shared/grey-back-2f62bbf83043.webp","/assets/images/products/honey-do-hero-007/grey-front.jpg":"/assets/images/products/honey-do-hero-007/grey-front.webp","/assets/images/products/honey-do-hero-007/hemp-back.jpg":"/assets/images/products/shared/hemp-back-e22bc5a4c417.webp","/assets/images/products/honey-do-hero-007/hemp-front.jpg":"/assets/images/products/honey-do-hero-007/hemp-front.webp","/assets/images/products/honey-do-hero-007/paprika-back.jpg":"/assets/images/products/shared/paprika-back-6bb487abe5b5.webp","/assets/images/products/honey-do-hero-007/paprika-front.jpg":"/assets/images/products/honey-do-hero-007/paprika-front.webp","/assets/images/products/honey-do-hero-007/pepper-back.jpg":"/assets/images/products/shared/pepper-back-9a030b514123.webp","/assets/images/products/honey-do-hero-007/pepper-front.jpg":"/assets/images/products/honey-do-hero-007/pepper-front.webp","/assets/images/products/honey-do-hero-007/sage-back.jpg":"/assets/images/products/shared/sage-back-528971b8213d.webp","/assets/images/products/honey-do-hero-007/sage-front.jpg":"/assets/images/products/honey-do-hero-007/sage-front.webp","/assets/images/products/honey-do-hero-007/sandstone-back.jpg":"/assets/images/products/shared/sandstone-back-06f98729c647.webp","/assets/images/products/honey-do-hero-007/sandstone-front.jpg":"/assets/images/products/honey-do-hero-007/sandstone-front.webp","/assets/images/products/honey-do-hero-007/white-back.jpg":"/assets/images/products/shared/white-back-7345655a4505.webp","/assets/images/products/honey-do-hero-007/white-front.jpg":"/assets/images/products/honey-do-hero-007/white-front.webp","/assets/images/products/honey-do-hero-008/black-back.jpg":"/assets/images/products/shared/black-back-f96ea32404e6.webp","/assets/images/products/honey-do-hero-008/black-front.jpg":"/assets/images/products/honey-do-hero-008/black-front.webp","/assets/images/products/honey-do-hero-008/graphite-back.jpg":"/assets/images/products/shared/graphite-back-f1eba1cfcba5.webp","/assets/images/products/honey-do-hero-008/graphite-front.jpg":"/assets/images/products/honey-do-hero-008/graphite-front.webp","/assets/images/products/honey-do-hero-008/green-back.jpg":"/assets/images/products/shared/green-back-060593f1be6c.webp","/assets/images/products/honey-do-hero-008/green-front.jpg":"/assets/images/products/honey-do-hero-008/green-front.webp","/assets/images/products/honey-do-hero-008/grey-back.jpg":"/assets/images/products/shared/grey-back-654722b7bdba.webp","/assets/images/products/honey-do-hero-008/grey-front.jpg":"/assets/images/products/honey-do-hero-008/grey-front.webp","/assets/images/products/honey-do-hero-008/heather-back.jpg":"/assets/images/products/shared/heather-back-f85555129a56.webp","/assets/images/products/honey-do-hero-008/heather-front.jpg":"/assets/images/products/honey-do-hero-008/heather-front.webp","/assets/images/products/honey-do-hero-008/military-back.jpg":"/assets/images/products/shared/military-back-c06a5b3d835f.webp","/assets/images/products/honey-do-hero-008/military-front.jpg":"/assets/images/products/honey-do-hero-008/military-front.webp","/assets/images/products/honey-do-hero-008/sport-grey-back.jpg":"/assets/images/products/shared/grey-back-57939ff1340a.webp","/assets/images/products/honey-do-hero-008/sport-grey-front.jpg":"/assets/images/products/honey-do-hero-008/sport-grey-front.webp","/assets/images/products/honey-do-hero-008/white-back.jpg":"/assets/images/products/shared/white-back-05d6cfb2bb53.webp","/assets/images/products/honey-do-hero-008/white-front.jpg":"/assets/images/products/honey-do-hero-008/white-front.webp","/assets/images/products/honey-do-hero-009/black-back.jpg":"/assets/images/products/shared/black-back-1652fd809b05.webp","/assets/images/products/honey-do-hero-009/black-front.jpg":"/assets/images/products/honey-do-hero-009/black-front.webp","/assets/images/products/honey-do-hero-009/graphite-back.jpg":"/assets/images/products/shared/graphite-back-6d82ed2ca69f.webp","/assets/images/products/honey-do-hero-009/graphite-front.jpg":"/assets/images/products/honey-do-hero-009/graphite-front.webp","/assets/images/products/honey-do-hero-009/grey-back.jpg":"/assets/images/products/shared/grey-back-2f62bbf83043.webp","/assets/images/products/honey-do-hero-009/grey-front.jpg":"/assets/images/products/honey-do-hero-009/grey-front.webp","/assets/images/products/honey-do-hero-009/hemp-back.jpg":"/assets/images/products/shared/hemp-back-e22bc5a4c417.webp","/assets/images/products/honey-do-hero-009/hemp-front.jpg":"/assets/images/products/honey-do-hero-009/hemp-front.webp","/assets/images/products/honey-do-hero-009/paprika-back.jpg":"/assets/images/products/shared/paprika-back-6bb487abe5b5.webp","/assets/images/products/honey-do-hero-009/paprika-front.jpg":"/assets/images/products/honey-do-hero-009/paprika-front.webp","/assets/images/products/honey-do-hero-009/pepper-back.jpg":"/assets/images/products/shared/pepper-back-9a030b514123.webp","/assets/images/products/honey-do-hero-009/pepper-front.jpg":"/assets/images/products/honey-do-hero-009/pepper-front.webp","/assets/images/products/honey-do-hero-009/sage-back.jpg":"/assets/images/products/shared/sage-back-528971b8213d.webp","/assets/images/products/honey-do-hero-009/sage-front.jpg":"/assets/images/products/honey-do-hero-009/sage-front.webp","/assets/images/products/honey-do-hero-009/sandstone-back.jpg":"/assets/images/products/shared/sandstone-back-06f98729c647.webp","/assets/images/products/honey-do-hero-009/sandstone-front.jpg":"/assets/images/products/honey-do-hero-009/sandstone-front.webp","/assets/images/products/honey-do-hero-009/white-back.jpg":"/assets/images/products/shared/white-back-7345655a4505.webp","/assets/images/products/honey-do-hero-009/white-front.jpg":"/assets/images/products/honey-do-hero-009/white-front.webp","/assets/images/products/honey-do-hero-010/black-back.jpg":"/assets/images/products/shared/black-back-f96ea32404e6.webp","/assets/images/products/honey-do-hero-010/black-front.jpg":"/assets/images/products/honey-do-hero-010/black-front.webp","/assets/images/products/honey-do-hero-010/graphite-back.jpg":"/assets/images/products/shared/graphite-back-f1eba1cfcba5.webp","/assets/images/products/honey-do-hero-010/graphite-front.jpg":"/assets/images/products/honey-do-hero-010/graphite-front.webp","/assets/images/products/honey-do-hero-010/green-back.jpg":"/assets/images/products/shared/green-back-060593f1be6c.webp","/assets/images/products/honey-do-hero-010/green-front.jpg":"/assets/images/products/honey-do-hero-010/green-front.webp","/assets/images/products/honey-do-hero-010/grey-back.jpg":"/assets/images/products/shared/grey-back-654722b7bdba.webp","/assets/images/products/honey-do-hero-010/grey-front.jpg":"/assets/images/products/honey-do-hero-010/grey-front.webp","/assets/images/products/honey-do-hero-010/heather-back.jpg":"/assets/images/products/shared/heather-back-f85555129a56.webp","/assets/images/products/honey-do-hero-010/heather-front.jpg":"/assets/images/products/honey-do-hero-010/heather-front.webp","/assets/images/products/honey-do-hero-010/sport-grey-back.jpg":"/assets/images/products/shared/grey-back-57939ff1340a.webp","/assets/images/products/honey-do-hero-010/sport-grey-front.jpg":"/assets/images/products/honey-do-hero-010/sport-grey-front.webp","/assets/images/products/honey-do-hero-010/white-back.jpg":"/assets/images/products/shared/white-back-05d6cfb2bb53.webp","/assets/images/products/honey-do-hero-010/white-front.jpg":"/assets/images/products/honey-do-hero-010/white-front.webp","/assets/images/products/honey-do-hero-011/espresso-back.jpg":"/assets/images/products/shared/espresso-back-9a95f860552d.webp","/assets/images/products/honey-do-hero-011/espresso-front.jpg":"/assets/images/products/honey-do-hero-011/espresso-front.webp","/assets/images/products/honey-do-hero-011/green-back.jpg":"/assets/images/products/shared/green-back-63af9024075f.webp","/assets/images/products/honey-do-hero-011/green-front.jpg":"/assets/images/products/honey-do-hero-011/green-front.webp","/assets/images/products/honey-do-hero-011/ivory-back.jpg":"/assets/images/products/shared/ivory-back-4bf267ef2bf8.webp","/assets/images/products/honey-do-hero-011/ivory-front.jpg":"/assets/images/products/honey-do-hero-011/ivory-front.webp","/assets/images/products/honey-do-hero-011/khaki-back.jpg":"/assets/images/products/shared/khaki-back-8a1c9b54c8cf.webp","/assets/images/products/honey-do-hero-011/khaki-front.jpg":"/assets/images/products/honey-do-hero-011/khaki-front.webp","/assets/images/products/honey-do-hero-011/mustard-back.jpg":"/assets/images/products/shared/mustard-back-2715e6e62108.webp","/assets/images/products/honey-do-hero-011/mustard-front.jpg":"/assets/images/products/honey-do-hero-011/mustard-front.webp","/assets/images/products/honey-do-hero-011/pepper-back.jpg":"/assets/images/products/shared/pepper-back-212f6ad9355a.webp","/assets/images/products/honey-do-hero-011/pepper-front.jpg":"/assets/images/products/honey-do-hero-011/pepper-front.webp","/assets/images/products/honey-do-hero-011/reef-back.jpg":"/assets/images/products/shared/reef-back-795590023c43.webp","/assets/images/products/honey-do-hero-011/reef-front.jpg":"/assets/images/products/honey-do-hero-011/reef-front.webp","/assets/images/products/honey-do-hero-011/spruce-back.jpg":"/assets/images/products/shared/spruce-back-4ca0ba11c2ca.webp","/assets/images/products/honey-do-hero-011/spruce-front.jpg":"/assets/images/products/honey-do-hero-011/spruce-front.webp","/assets/images/products/honey-do-hero-011/white-back.jpg":"/assets/images/products/shared/back-e4fc98304f12.webp","/assets/images/products/honey-do-hero-011/white-front.jpg":"/assets/images/products/honey-do-hero-011/white-front.webp","/assets/images/products/honey-do-hero-012/black-back.jpg":"/assets/images/products/shared/black-back-f96ea32404e6.webp","/assets/images/products/honey-do-hero-012/black-front.jpg":"/assets/images/products/honey-do-hero-012/black-front.webp","/assets/images/products/honey-do-hero-012/graphite-back.jpg":"/assets/images/products/shared/grayscale-graphite-back-00dc85e9738b.webp","/assets/images/products/honey-do-hero-012/graphite-front.jpg":"/assets/images/products/honey-do-hero-012/graphite-front.webp","/assets/images/products/honey-do-hero-012/green-back.jpg":"/assets/images/products/shared/grayscale-green-back-03144975eabc.webp","/assets/images/products/honey-do-hero-012/green-front.jpg":"/assets/images/products/honey-do-hero-012/green-front.webp","/assets/images/products/honey-do-hero-012/grey-back.jpg":"/assets/images/products/shared/grayscale-grey-back-94a0fc98d866.webp","/assets/images/products/honey-do-hero-012/grey-front.jpg":"/assets/images/products/honey-do-hero-012/grey-front.webp","/assets/images/products/honey-do-hero-012/white-back.jpg":"/assets/images/products/shared/grayscale-white-back-996a35f80087.webp","/assets/images/products/honey-do-hero-012/white-front.jpg":"/assets/images/products/honey-do-hero-012/white-front.webp","/assets/images/products/honey-do-hero-013/black-back.jpg":"/assets/images/products/shared/black-back-f96ea32404e6.webp","/assets/images/products/honey-do-hero-013/black-front.jpg":"/assets/images/products/honey-do-hero-013/black-front.webp","/assets/images/products/honey-do-hero-013/dark-heather-back.jpg":"/assets/images/products/shared/dark-heather-back-50f8cb1e60dd.webp","/assets/images/products/honey-do-hero-013/dark-heather-front.jpg":"/assets/images/products/honey-do-hero-013/dark-heather-front.webp","/assets/images/products/honey-do-hero-013/graphite-back.jpg":"/assets/images/products/shared/graphite-back-f1eba1cfcba5.webp","/assets/images/products/honey-do-hero-013/graphite-front.jpg":"/assets/images/products/honey-do-hero-013/graphite-front.webp","/assets/images/products/honey-do-hero-013/green-back.jpg":"/assets/images/products/shared/green-back-060593f1be6c.webp","/assets/images/products/honey-do-hero-013/green-front.jpg":"/assets/images/products/honey-do-hero-013/green-front.webp","/assets/images/products/honey-do-hero-013/grey-back.jpg":"/assets/images/products/shared/grey-back-57939ff1340a.webp","/assets/images/products/honey-do-hero-013/grey-front.jpg":"/assets/images/products/honey-do-hero-013/grey-front.webp","/assets/images/products/honey-do-hero-013/heather-back.jpg":"/assets/images/products/shared/heather-back-f85555129a56.webp","/assets/images/products/honey-do-hero-013/heather-front.jpg":"/assets/images/products/honey-do-hero-013/heather-front.webp","/assets/images/products/honey-do-hero-013/military-back.jpg":"/assets/images/products/shared/military-back-c06a5b3d835f.webp","/assets/images/products/honey-do-hero-013/military-front.jpg":"/assets/images/products/honey-do-hero-013/military-front.webp","/assets/images/products/honey-do-hero-013/white-back.jpg":"/assets/images/products/shared/white-back-05d6cfb2bb53.webp","/assets/images/products/honey-do-hero-013/white-front.jpg":"/assets/images/products/honey-do-hero-013/white-front.webp","/assets/images/products/honey-do-hero-014/granite-back.jpg":"/assets/images/products/shared/granite-back-fb4df80edd00.webp","/assets/images/products/honey-do-hero-014/granite-front.jpg":"/assets/images/products/honey-do-hero-014/granite-front.webp","/assets/images/products/honey-do-hero-014/graphite-back.jpg":"/assets/images/products/shared/graphite-back-6d82ed2ca69f.webp","/assets/images/products/honey-do-hero-014/graphite-front.jpg":"/assets/images/products/honey-do-hero-014/graphite-front.webp","/assets/images/products/honey-do-hero-014/grey-back.jpg":"/assets/images/products/shared/grey-back-2f62bbf83043.webp","/assets/images/products/honey-do-hero-014/grey-front.jpg":"/assets/images/products/honey-do-hero-014/grey-front.webp","/assets/images/products/honey-do-hero-014/hemp-back.jpg":"/assets/images/products/shared/hemp-back-e22bc5a4c417.webp","/assets/images/products/honey-do-hero-014/hemp-front.jpg":"/assets/images/products/honey-do-hero-014/hemp-front.webp","/assets/images/products/honey-do-hero-014/paprika-back.jpg":"/assets/images/products/shared/paprika-back-6bb487abe5b5.webp","/assets/images/products/honey-do-hero-014/paprika-front.jpg":"/assets/images/products/honey-do-hero-014/paprika-front.webp","/assets/images/products/honey-do-hero-014/pepper-back.jpg":"/assets/images/products/shared/pepper-back-212f6ad9355a.webp","/assets/images/products/honey-do-hero-014/pepper-front.jpg":"/assets/images/products/honey-do-hero-014/pepper-front.webp","/assets/images/products/honey-do-hero-014/sandstone-back.jpg":"/assets/images/products/shared/sandstone-back-06f98729c647.webp","/assets/images/products/honey-do-hero-014/sandstone-front.jpg":"/assets/images/products/honey-do-hero-014/sandstone-front.webp","/assets/images/products/honey-do-hero-014/white-back.jpg":"/assets/images/products/shared/white-back-7345655a4505.webp","/assets/images/products/honey-do-hero-014/white-front.jpg":"/assets/images/products/honey-do-hero-014/white-front.webp","/assets/images/products/honey-do-hero-015/espresso-back.jpg":"/assets/images/products/shared/espresso-back-9a95f860552d.webp","/assets/images/products/honey-do-hero-015/espresso-front.jpg":"/assets/images/products/honey-do-hero-015/espresso-front.webp","/assets/images/products/honey-do-hero-015/hemp-back.jpg":"/assets/images/products/shared/green-back-63af9024075f.webp","/assets/images/products/honey-do-hero-015/hemp-front.jpg":"/assets/images/products/honey-do-hero-015/hemp-front.webp","/assets/images/products/honey-do-hero-015/ivory-back.jpg":"/assets/images/products/shared/ivory-back-4bf267ef2bf8.webp","/assets/images/products/honey-do-hero-015/ivory-front.jpg":"/assets/images/products/honey-do-hero-015/ivory-front.webp","/assets/images/products/honey-do-hero-015/khaki-back.jpg":"/assets/images/products/shared/khaki-back-8a1c9b54c8cf.webp","/assets/images/products/honey-do-hero-015/khaki-front.jpg":"/assets/images/products/honey-do-hero-015/khaki-front.webp","/assets/images/products/honey-do-hero-015/mustard-back.jpg":"/assets/images/products/shared/mustard-back-2715e6e62108.webp","/assets/images/products/honey-do-hero-015/mustard-front.jpg":"/assets/images/products/honey-do-hero-015/mustard-front.webp","/assets/images/products/honey-do-hero-015/pepper-back.jpg":"/assets/images/products/shared/pepper-back-212f6ad9355a.webp","/assets/images/products/honey-do-hero-015/pepper-front.jpg":"/assets/images/products/honey-do-hero-015/pepper-front.webp","/assets/images/products/honey-do-hero-015/reef-back.jpg":"/assets/images/products/shared/reef-back-795590023c43.webp","/assets/images/products/honey-do-hero-015/reef-front.jpg":"/assets/images/products/honey-do-hero-015/reef-front.webp","/assets/images/products/honey-do-hero-015/spruce-back.jpg":"/assets/images/products/shared/spruce-back-4ca0ba11c2ca.webp","/assets/images/products/honey-do-hero-015/spruce-front.jpg":"/assets/images/products/honey-do-hero-015/spruce-front.webp","/assets/images/products/honey-do-hero-015/white-back.jpg":"/assets/images/products/shared/back-e4fc98304f12.webp","/assets/images/products/honey-do-hero-015/white-front.jpg":"/assets/images/products/honey-do-hero-015/white-front.webp","/assets/images/products/honey-do-hero-016/black-back.jpg":"/assets/images/products/shared/black-back-f96ea32404e6.webp","/assets/images/products/honey-do-hero-016/black-front.jpg":"/assets/images/products/honey-do-hero-016/black-front.webp","/assets/images/products/honey-do-hero-016/green-back.jpg":"/assets/images/products/shared/grayscale-green-back-03144975eabc.webp","/assets/images/products/honey-do-hero-016/green-front.jpg":"/assets/images/products/honey-do-hero-016/green-front.webp","/assets/images/products/honey-do-hero-016/grey-back.jpg":"/assets/images/products/shared/grayscale-grey-back-94a0fc98d866.webp","/assets/images/products/honey-do-hero-016/grey-front.jpg":"/assets/images/products/honey-do-hero-016/grey-front.webp","/assets/images/products/honey-do-hero-016/heather-back.jpg":"/assets/images/products/shared/grayscale-graphite-back-00dc85e9738b.webp","/assets/images/products/honey-do-hero-016/heather-front.jpg":"/assets/images/products/honey-do-hero-016/heather-front.webp","/assets/images/products/honey-do-hero-016/white-back.jpg":"/assets/images/products/shared/grayscale-white-back-996a35f80087.webp","/assets/images/products/honey-do-hero-016/white-front.jpg":"/assets/images/products/honey-do-hero-016/white-front.webp","/assets/images/products/honey-do-hero-017/granite-back.jpg":"/assets/images/products/shared/granite-back-fb4df80edd00.webp","/assets/images/products/honey-do-hero-017/granite-front.jpg":"/assets/images/products/honey-do-hero-017/granite-front.webp","/assets/images/products/honey-do-hero-017/ivory-back.jpg":"/assets/images/products/shared/ivory-back-4bf267ef2bf8.webp","/assets/images/products/honey-do-hero-017/ivory-front.jpg":"/assets/images/products/honey-do-hero-017/ivory-front.webp","/assets/images/products/honey-do-hero-017/paprika-back.jpg":"/assets/images/products/shared/paprika-back-6bb487abe5b5.webp","/assets/images/products/honey-do-hero-017/paprika-front.jpg":"/assets/images/products/honey-do-hero-017/paprika-front.webp","/assets/images/products/honey-do-hero-017/pepper-back.jpg":"/assets/images/products/shared/pepper-back-9a030b514123.webp","/assets/images/products/honey-do-hero-017/pepper-front.jpg":"/assets/images/products/honey-do-hero-017/pepper-front.webp","/assets/images/products/honey-do-hero-017/spruce-back.jpg":"/assets/images/products/shared/spruce-back-4ca0ba11c2ca.webp","/assets/images/products/honey-do-hero-017/spruce-front.jpg":"/assets/images/products/honey-do-hero-017/spruce-front.webp","/assets/images/products/honey-do-hero-017/white-back.jpg":"/assets/images/products/shared/white-back-7345655a4505.webp","/assets/images/products/honey-do-hero-017/white-front.jpg":"/assets/images/products/honey-do-hero-017/white-front.webp","/assets/images/products/honey-do-hero-018/black-back.jpg":"/assets/images/products/shared/black-back-f96ea32404e6.webp","/assets/images/products/honey-do-hero-018/black-front.jpg":"/assets/images/products/honey-do-hero-018/black-front.webp","/assets/images/products/honey-do-hero-018/dark-grey-back.jpg":"/assets/images/products/shared/graphite-back-f1eba1cfcba5.webp","/assets/images/products/honey-do-hero-018/dark-grey-front.jpg":"/assets/images/products/honey-do-hero-018/dark-grey-front.webp","/assets/images/products/honey-do-hero-018/green-back.jpg":"/assets/images/products/shared/green-back-060593f1be6c.webp","/assets/images/products/honey-do-hero-018/green-front.jpg":"/assets/images/products/honey-do-hero-018/green-front.webp","/assets/images/products/honey-do-hero-018/grey-back.jpg":"/assets/images/products/shared/grey-back-57939ff1340a.webp","/assets/images/products/honey-do-hero-018/grey-front.jpg":"/assets/images/products/honey-do-hero-018/grey-front.webp","/assets/images/products/honey-do-hero-018/heather-back.jpg":"/assets/images/products/shared/heather-back-f85555129a56.webp","/assets/images/products/honey-do-hero-018/heather-front.jpg":"/assets/images/products/honey-do-hero-018/heather-front.webp","/assets/images/products/honey-do-hero-018/military-back.jpg":"/assets/images/products/shared/military-back-c06a5b3d835f.webp","/assets/images/products/honey-do-hero-018/military-front.jpg":"/assets/images/products/honey-do-hero-018/military-front.webp","/assets/images/products/honey-do-hero-018/white-back.jpg":"/assets/images/products/shared/white-back-05d6cfb2bb53.webp","/assets/images/products/honey-do-hero-018/white-front.jpg":"/assets/images/products/honey-do-hero-018/white-front.webp","/assets/images/products/honey-do-hero-019/black-back.jpg":"/assets/images/products/shared/black-back-f96ea32404e6.webp","/assets/images/products/honey-do-hero-019/black-front.jpg":"/assets/images/products/shared/black-front-1741e1e1df48.webp","/assets/images/products/honey-do-hero-019/graphite-back.jpg":"/assets/images/products/shared/graphite-back-f1eba1cfcba5.webp","/assets/images/products/honey-do-hero-019/graphite-front.jpg":"/assets/images/products/shared/graphite-front-77a9163653b8.webp","/assets/images/products/honey-do-hero-019/green-back.jpg":"/assets/images/products/shared/green-back-060593f1be6c.webp","/assets/images/products/honey-do-hero-019/green-front.jpg":"/assets/images/products/shared/green-front-56bebf61b839.webp","/assets/images/products/honey-do-hero-019/grey-back.jpg":"/assets/images/products/shared/grey-back-654722b7bdba.webp","/assets/images/products/honey-do-hero-019/grey-front.jpg":"/assets/images/products/shared/grey-front-cec0a4c1de5a.webp","/assets/images/products/honey-do-hero-019/heather-back.jpg":"/assets/images/products/shared/heather-back-f85555129a56.webp","/assets/images/products/honey-do-hero-019/heather-front.jpg":"/assets/images/products/shared/heather-front-8e772c7ae8cd.webp","/assets/images/products/honey-do-hero-019/military-back.jpg":"/assets/images/products/shared/military-back-c06a5b3d835f.webp","/assets/images/products/honey-do-hero-019/military-front.jpg":"/assets/images/products/shared/military-front-5600cca87ec5.webp","/assets/images/products/honey-do-hero-019/sport-grey-back.jpg":"/assets/images/products/shared/grey-back-57939ff1340a.webp","/assets/images/products/honey-do-hero-019/sport-grey-front.jpg":"/assets/images/products/shared/sport-grey-front-8b15eb352046.webp","/assets/images/products/honey-do-hero-019/white-back.jpg":"/assets/images/products/shared/white-back-05d6cfb2bb53.webp","/assets/images/products/honey-do-hero-019/white-front.jpg":"/assets/images/products/shared/white-front-413dc6447100.webp","/assets/images/products/honey-do-hero-020/black-back.jpg":"/assets/images/products/shared/black-back-f96ea32404e6.webp","/assets/images/products/honey-do-hero-020/black-front.jpg":"/assets/images/products/shared/black-front-1741e1e1df48.webp","/assets/images/products/honey-do-hero-020/graphite-back.jpg":"/assets/images/products/shared/graphite-back-f1eba1cfcba5.webp","/assets/images/products/honey-do-hero-020/graphite-front.jpg":"/assets/images/products/shared/graphite-front-77a9163653b8.webp","/assets/images/products/honey-do-hero-020/green-back.jpg":"/assets/images/products/shared/green-back-060593f1be6c.webp","/assets/images/products/honey-do-hero-020/green-front.jpg":"/assets/images/products/shared/green-front-56bebf61b839.webp","/assets/images/products/honey-do-hero-020/grey-back.jpg":"/assets/images/products/shared/grey-back-654722b7bdba.webp","/assets/images/products/honey-do-hero-020/grey-front.jpg":"/assets/images/products/shared/grey-front-cec0a4c1de5a.webp","/assets/images/products/honey-do-hero-020/heather-back.jpg":"/assets/images/products/shared/heather-back-f85555129a56.webp","/assets/images/products/honey-do-hero-020/heather-front.jpg":"/assets/images/products/shared/heather-front-8e772c7ae8cd.webp","/assets/images/products/honey-do-hero-020/military-back.jpg":"/assets/images/products/shared/military-back-c06a5b3d835f.webp","/assets/images/products/honey-do-hero-020/military-front.jpg":"/assets/images/products/shared/military-front-5600cca87ec5.webp","/assets/images/products/honey-do-hero-020/sport-grey-back.jpg":"/assets/images/products/shared/grey-back-57939ff1340a.webp","/assets/images/products/honey-do-hero-020/sport-grey-front.jpg":"/assets/images/products/shared/sport-grey-front-8b15eb352046.webp","/assets/images/products/honey-do-hero-020/white-back.jpg":"/assets/images/products/shared/white-back-05d6cfb2bb53.webp","/assets/images/products/honey-do-hero-020/white-front.jpg":"/assets/images/products/shared/white-front-413dc6447100.webp","/assets/images/products/honey-do-hero-021/granite-back.jpg":"/assets/images/products/shared/granite-back-fb4df80edd00.webp","/assets/images/products/honey-do-hero-021/granite-front.jpg":"/assets/images/products/honey-do-hero-021/granite-front.webp","/assets/images/products/honey-do-hero-021/ivory-back.jpg":"/assets/images/products/shared/ivory-back-4bf267ef2bf8.webp","/assets/images/products/honey-do-hero-021/ivory-front.jpg":"/assets/images/products/honey-do-hero-021/ivory-front.webp","/assets/images/products/honey-do-hero-021/papikra-back.jpg":"/assets/images/products/shared/paprika-back-6bb487abe5b5.webp","/assets/images/products/honey-do-hero-021/papikra-front.jpg":"/assets/images/products/honey-do-hero-021/papikra-front.webp","/assets/images/products/honey-do-hero-021/pepper-back.jpg":"/assets/images/products/shared/pepper-back-9a030b514123.webp","/assets/images/products/honey-do-hero-021/pepper-front.jpg":"/assets/images/products/honey-do-hero-021/pepper-front.webp","/assets/images/products/honey-do-hero-021/spruce-back.jpg":"/assets/images/products/shared/spruce-back-4ca0ba11c2ca.webp","/assets/images/products/honey-do-hero-021/spruce-front.jpg":"/assets/images/products/honey-do-hero-021/spruce-front.webp","/assets/images/products/honey-do-hero-021/white-back.jpg":"/assets/images/products/shared/white-back-7345655a4505.webp","/assets/images/products/honey-do-hero-021/white-front.jpg":"/assets/images/products/honey-do-hero-021/white-front.webp","/assets/images/products/honey-do-hero-022/black-back.jpg":"/assets/images/products/shared/black-back-f96ea32404e6.webp","/assets/images/products/honey-do-hero-022/black-front.jpg":"/assets/images/products/honey-do-hero-022/black-front.webp","/assets/images/products/honey-do-hero-022/graphite-back..jpg":"/assets/images/products/shared/graphite-back-f1eba1cfcba5.webp","/assets/images/products/honey-do-hero-022/graphite-front.jpg":"/assets/images/products/honey-do-hero-022/graphite-front.webp","/assets/images/products/honey-do-hero-022/green-back.jpg":"/assets/images/products/shared/green-back-060593f1be6c.webp","/assets/images/products/honey-do-hero-022/green-front.jpg":"/assets/images/products/honey-do-hero-022/green-front.webp","/assets/images/products/honey-do-hero-022/grey-back.jpg":"/assets/images/products/shared/grey-back-57939ff1340a.webp","/assets/images/products/honey-do-hero-022/grey-front.jpg":"/assets/images/products/honey-do-hero-022/grey-front.webp","/assets/images/products/honey-do-hero-022/heather-back.jpg":"/assets/images/products/shared/heather-back-f85555129a56.webp","/assets/images/products/honey-do-hero-022/heather-front.jpg":"/assets/images/products/honey-do-hero-022/heather-front.webp","/assets/images/products/honey-do-hero-022/military-back.jpg":"/assets/images/products/shared/military-back-c06a5b3d835f.webp","/assets/images/products/honey-do-hero-022/military-front.jpg":"/assets/images/products/honey-do-hero-022/military-front.webp","/assets/images/products/honey-do-hero-022/white-back.jpg":"/assets/images/products/shared/white-back-05d6cfb2bb53.webp","/assets/images/products/honey-do-hero-022/white-front.jpg":"/assets/images/products/honey-do-hero-022/white-front.webp","/assets/images/products/honey-do-hero-023/black-back.jpg":"/assets/images/products/shared/black-back-1652fd809b05.webp","/assets/images/products/honey-do-hero-023/black-front.jpg":"/assets/images/products/honey-do-hero-023/black-front.webp","/assets/images/products/honey-do-hero-023/graphite-back.jpg":"/assets/images/products/shared/graphite-back-6d82ed2ca69f.webp","/assets/images/products/honey-do-hero-023/graphite-front.jpg":"/assets/images/products/honey-do-hero-023/graphite-front.webp","/assets/images/products/honey-do-hero-023/grey-back.jpg":"/assets/images/products/shared/grey-back-2f62bbf83043.webp","/assets/images/products/honey-do-hero-023/grey-front.jpg":"/assets/images/products/honey-do-hero-023/grey-front.webp","/assets/images/products/honey-do-hero-023/hemp-back.jpg":"/assets/images/products/shared/hemp-back-e22bc5a4c417.webp","/assets/images/products/honey-do-hero-023/hemp-front.jpg":"/assets/images/products/honey-do-hero-023/hemp-front.webp","/assets/images/products/honey-do-hero-023/paprika-back.jpg":"/assets/images/products/shared/paprika-back-6bb487abe5b5.webp","/assets/images/products/honey-do-hero-023/paprika-front.jpg":"/assets/images/products/honey-do-hero-023/paprika-front.webp","/assets/images/products/honey-do-hero-023/pepper-back.jpg":"/assets/images/products/shared/pepper-back-9a030b514123.webp","/assets/images/products/honey-do-hero-023/pepper-front.jpg":"/assets/images/products/honey-do-hero-023/pepper-front.webp","/assets/images/products/honey-do-hero-023/sage-back.jpg":"/assets/images/products/shared/sage-back-528971b8213d.webp","/assets/images/products/honey-do-hero-023/sage-front.jpg":"/assets/images/products/honey-do-hero-023/sage-front.webp","/assets/images/products/honey-do-hero-023/sandstone-back.jpg":"/assets/images/products/shared/sandstone-back-06f98729c647.webp","/assets/images/products/honey-do-hero-023/sandstone-front.jpg":"/assets/images/products/honey-do-hero-023/sandstone-front.webp","/assets/images/products/honey-do-hero-023/white-back.jpg":"/assets/images/products/shared/white-back-7345655a4505.webp","/assets/images/products/honey-do-hero-023/white-front.jpg":"/assets/images/products/honey-do-hero-023/white-front.webp","/assets/images/products/honey-do-hero-024/black-back.jpg":"/assets/images/products/shared/black-back-f96ea32404e6.webp","/assets/images/products/honey-do-hero-024/black-front.jpg":"/assets/images/products/honey-do-hero-024/black-front.webp","/assets/images/products/honey-do-hero-024/graphite-back.jpg":"/assets/images/products/shared/graphite-back-f1eba1cfcba5.webp","/assets/images/products/honey-do-hero-024/graphite-front.jpg":"/assets/images/products/honey-do-hero-024/graphite-front.webp","/assets/images/products/honey-do-hero-024/green-back.jpg":"/assets/images/products/shared/green-back-060593f1be6c.webp","/assets/images/products/honey-do-hero-024/green-front.jpg":"/assets/images/products/honey-do-hero-024/green-front.webp","/assets/images/products/honey-do-hero-024/heather-back.jpg":"/assets/images/products/shared/heather-back-f85555129a56.webp","/assets/images/products/honey-do-hero-024/heather-front.jpg":"/assets/images/products/honey-do-hero-024/heather-front.webp","/assets/images/products/honey-do-hero-024/military-back.jpg":"/assets/images/products/shared/military-back-c06a5b3d835f.webp","/assets/images/products/honey-do-hero-024/military-front.jpg":"/assets/images/products/honey-do-hero-024/military-front.webp","/assets/images/products/honey-do-hero-024/sport-grey-back.jpg":"/assets/images/products/shared/grey-back-57939ff1340a.webp","/assets/images/products/honey-do-hero-024/sport-grey-front.jpg":"/assets/images/products/honey-do-hero-024/sport-grey-front.webp","/assets/images/products/honey-do-hero-024/white-back.jpg":"/assets/images/products/shared/white-back-05d6cfb2bb53.webp","/assets/images/products/honey-do-hero-024/white-front.jpg":"/assets/images/products/honey-do-hero-024/white-front.webp","/assets/images/products/honey-do-hero-025/black-back.jpg":"/assets/images/products/shared/black-back-1652fd809b05.webp","/assets/images/products/honey-do-hero-025/black-front.jpg":"/assets/images/products/honey-do-hero-025/black-front.webp","/assets/images/products/honey-do-hero-025/graphite-back.jpg":"/assets/images/products/shared/graphite-back-6d82ed2ca69f.webp","/assets/images/products/honey-do-hero-025/graphite-front.jpg":"/assets/images/products/honey-do-hero-025/graphite-front.webp","/assets/images/products/honey-do-hero-025/grey-front.jpg":"/assets/images/products/honey-do-hero-025/grey-front.webp","/assets/images/products/honey-do-hero-025/hemp-back.jpg":"/assets/images/products/shared/hemp-back-e22bc5a4c417.webp","/assets/images/products/honey-do-hero-025/hemp-front.jpg":"/assets/images/products/honey-do-hero-025/hemp-front.webp","/assets/images/products/honey-do-hero-025/paprika-back.jpg":"/assets/images/products/shared/paprika-back-6bb487abe5b5.webp","/assets/images/products/honey-do-hero-025/paprika-front.jpg":"/assets/images/products/honey-do-hero-025/paprika-front.webp","/assets/images/products/honey-do-hero-025/pepper-back.jpg":"/assets/images/products/shared/pepper-back-9a030b514123.webp","/assets/images/products/honey-do-hero-025/pepper-front.jpg":"/assets/images/products/honey-do-hero-025/pepper-front.webp","/assets/images/products/honey-do-hero-025/sage-back.jpg":"/assets/images/products/shared/sage-back-528971b8213d.webp","/assets/images/products/honey-do-hero-025/sage-front.jpg":"/assets/images/products/honey-do-hero-025/sage-front.webp","/assets/images/products/honey-do-hero-025/sandstone-back.jpg":"/assets/images/products/shared/sandstone-back-06f98729c647.webp","/assets/images/products/honey-do-hero-025/sandstone-front.jpg":"/assets/images/products/honey-do-hero-025/sandstone-front.webp","/assets/images/products/honey-do-hero-025/white-back.jpg":"/assets/images/products/shared/white-back-7345655a4505.webp","/assets/images/products/honey-do-hero-025/white-front.jpg":"/assets/images/products/honey-do-hero-025/white-front.webp","/assets/images/products/honey-do-hero-026/black-back.jpg":"/assets/images/products/shared/black-back-f96ea32404e6.webp","/assets/images/products/honey-do-hero-026/black-front.jpg":"/assets/images/products/honey-do-hero-026/black-front.webp","/assets/images/products/honey-do-hero-026/graphite-back.jpg":"/assets/images/products/shared/graphite-back-f1eba1cfcba5.webp","/assets/images/products/honey-do-hero-026/graphite-front.jpg":"/assets/images/products/honey-do-hero-026/graphite-front.webp","/assets/images/products/honey-do-hero-026/green-back.jpg":"/assets/images/products/shared/green-back-060593f1be6c.webp","/assets/images/products/honey-do-hero-026/green-front.jpg":"/assets/images/products/honey-do-hero-026/green-front.webp","/assets/images/products/honey-do-hero-026/heather-back.jpg":"/assets/images/products/shared/heather-back-f85555129a56.webp","/assets/images/products/honey-do-hero-026/heather-front.jpg":"/assets/images/products/honey-do-hero-026/heather-front.webp","/assets/images/products/honey-do-hero-026/military-back.jpg":"/assets/images/products/shared/military-back-c06a5b3d835f.webp","/assets/images/products/honey-do-hero-026/military-front.jpg":"/assets/images/products/honey-do-hero-026/military-front.webp","/assets/images/products/honey-do-hero-026/sport-grey-back.jpg":"/assets/images/products/shared/grey-back-57939ff1340a.webp","/assets/images/products/honey-do-hero-026/sport-grey-front.jpg":"/assets/images/products/honey-do-hero-026/sport-grey-front.webp","/assets/images/products/honey-do-hero-026/white-back.jpg":"/assets/images/products/shared/white-back-05d6cfb2bb53.webp","/assets/images/products/honey-do-hero-026/white-front.jpg":"/assets/images/products/honey-do-hero-026/white-front.webp","/assets/images/products/honey-do-hero-027/black-back.jpg":"/assets/images/products/shared/black-back-1652fd809b05.webp","/assets/images/products/honey-do-hero-027/black-front.jpg":"/assets/images/products/honey-do-hero-027/black-front.webp","/assets/images/products/honey-do-hero-027/graphite-back.jpg":"/assets/images/products/shared/graphite-back-6d82ed2ca69f.webp","/assets/images/products/honey-do-hero-027/graphite-front.jpg":"/assets/images/products/honey-do-hero-027/graphite-front.webp","/assets/images/products/honey-do-hero-027/grey-back.jpg":"/assets/images/products/shared/grey-back-2f62bbf83043.webp","/assets/images/products/honey-do-hero-027/grey-front.jpg":"/assets/images/products/honey-do-hero-027/grey-front.webp","/assets/images/products/honey-do-hero-027/hemp-back.jpg":"/assets/images/products/shared/hemp-back-e22bc5a4c417.webp","/assets/images/products/honey-do-hero-027/hemp-front.jpg":"/assets/images/products/honey-do-hero-027/hemp-front.webp","/assets/images/products/honey-do-hero-027/paprika-back.jpg":"/assets/images/products/shared/paprika-back-6bb487abe5b5.webp","/assets/images/products/honey-do-hero-027/paprika-front.jpg":"/assets/images/products/honey-do-hero-027/paprika-front.webp","/assets/images/products/honey-do-hero-027/pepper-back.jpg":"/assets/images/products/shared/pepper-back-9a030b514123.webp","/assets/images/products/honey-do-hero-027/pepper-front.jpg":"/assets/images/products/honey-do-hero-027/pepper-front.webp","/assets/images/products/honey-do-hero-027/sage-back.jpg":"/assets/images/products/shared/sage-back-528971b8213d.webp","/assets/images/products/honey-do-hero-027/sage-front.jpg":"/assets/images/products/honey-do-hero-027/sage-front.webp","/assets/images/products/honey-do-hero-027/sandstone-back.jpg":"/assets/images/products/shared/sandstone-back-06f98729c647.webp","/assets/images/products/honey-do-hero-027/sandstone-front.jpg":"/assets/images/products/honey-do-hero-027/sandstone-front.webp","/assets/images/products/honey-do-hero-028/black-back.jpg":"/assets/images/products/shared/black-back-f96ea32404e6.webp","/assets/images/products/honey-do-hero-028/black-front.jpg":"/assets/images/products/honey-do-hero-028/black-front.webp","/assets/images/products/honey-do-hero-028/green-back.jpg":"/assets/images/products/shared/green-back-060593f1be6c.webp","/assets/images/products/honey-do-hero-028/green-front.jpg":"/assets/images/products/honey-do-hero-028/green-front.webp","/assets/images/products/honey-do-hero-028/heather-back.jpg":"/assets/images/products/shared/graphite-back-f1eba1cfcba5.webp","/assets/images/products/honey-do-hero-028/heather-front.jpg":"/assets/images/products/honey-do-hero-028/heather-front.webp","/assets/images/products/honey-do-hero-028/military-back.jpg":"/assets/images/products/shared/military-back-c06a5b3d835f.webp","/assets/images/products/honey-do-hero-028/military-front.jpg":"/assets/images/products/honey-do-hero-028/military-front.webp","/assets/images/products/honey-do-hero-028/sport-grey-back.jpg":"/assets/images/products/shared/grey-back-57939ff1340a.webp","/assets/images/products/honey-do-hero-028/sport-grey-front.jpg":"/assets/images/products/honey-do-hero-028/sport-grey-front.webp","/assets/images/products/honey-do-hero-028/white-back.jpg":"/assets/images/products/shared/white-back-05d6cfb2bb53.webp","/assets/images/products/honey-do-hero-028/white-front.jpg":"/assets/images/products/honey-do-hero-028/white-front.webp","/assets/images/products/honey-do-mat-001/back.jpg":"/assets/images/products/honey-do-mat-001/back.webp","/assets/images/products/honey-do-mat-001/close.jpg":"/assets/images/products/honey-do-mat-001/close.webp","/assets/images/products/honey-do-mat-001/context.jpg":"/assets/images/products/honey-do-mat-001/context.webp","/assets/images/products/honey-do-mat-001/front.jpg":"/assets/images/products/honey-do-mat-001/front.webp","/assets/images/products/honey-do-mug-001/back.jpg":"/assets/images/products/honey-do-mug-001/back.webp","/assets/images/products/honey-do-mug-001/front.jpg":"/assets/images/products/honey-do-mug-001/front.webp","/assets/images/products/honey-do-mug-001/left.jpg":"/assets/images/products/honey-do-mug-001/left.webp","/assets/images/products/honey-do-mug-001/right.jpg":"/assets/images/products/honey-do-mug-001/right.webp","/assets/images/products/honey-do-mug-002/back.jpg":"/assets/images/products/shared/back-39b582ec6598.webp","/assets/images/products/honey-do-mug-002/front.jpg":"/assets/images/products/honey-do-mug-002/front.webp","/assets/images/products/honey-do-mug-002/full.jpg":"/assets/images/products/honey-do-mug-002/full.webp","/assets/images/products/honey-do-mug-002/left.jpg":"/assets/images/products/honey-do-mug-002/left.webp","/assets/images/products/honey-do-mug-002/right.jpg":"/assets/images/products/honey-do-mug-002/right.webp","/assets/images/products/honey-do-mug-003/back.jpg":"/assets/images/products/shared/back-39b582ec6598.webp","/assets/images/products/honey-do-mug-003/black-back.jpg":"/assets/images/products/shared/black-back-7c359ca86426.webp","/assets/images/products/honey-do-mug-003/black-front.jpg":"/assets/images/products/honey-do-mug-003/black-front.webp","/assets/images/products/honey-do-mug-003/black-left.jpg":"/assets/images/products/honey-do-mug-003/black-left.webp","/assets/images/products/honey-do-mug-003/front.jpg":"/assets/images/products/honey-do-mug-003/front.webp","/assets/images/products/honey-do-mug-003/full.jpg":"/assets/images/products/honey-do-mug-003/full.webp","/assets/images/products/honey-do-mug-003/left.jpg":"/assets/images/products/honey-do-mug-003/left.webp","/assets/images/products/honey-do-mug-003/right.jpg":"/assets/images/products/honey-do-mug-003/right.webp","/assets/images/products/honey-do-mug-004/black-back.jpg":"/assets/images/products/shared/black-back-7c359ca86426.webp","/assets/images/products/honey-do-mug-004/black-front.jpg":"/assets/images/products/honey-do-mug-004/black-front.webp","/assets/images/products/honey-do-mug-004/black-right.jpg":"/assets/images/products/honey-do-mug-004/black-right.webp","/assets/images/products/honey-do-mug-004/white-back.jpg":"/assets/images/products/shared/back-39b582ec6598.webp","/assets/images/products/honey-do-mug-004/white-front.jpg":"/assets/images/products/honey-do-mug-004/white-front.webp","/assets/images/products/honey-do-mug-004/white-left.jpg":"/assets/images/products/honey-do-mug-004/white-left.webp","/assets/images/products/honey-do-mug-005/white-back.jpg":"/assets/images/products/shared/back-39b582ec6598.webp","/assets/images/products/honey-do-mug-005/white-context.jpg":"/assets/images/products/honey-do-mug-005/white-context.webp","/assets/images/products/honey-do-mug-005/white-front.jpg":"/assets/images/products/honey-do-mug-005/white-front.webp","/assets/images/products/honey-do-mug-005/white-left.jpg":"/assets/images/products/honey-do-mug-005/white-left.webp","/assets/images/products/honey-do-mug-006/white-back.jpg":"/assets/images/products/shared/back-39b582ec6598.webp","/assets/images/products/honey-do-mug-006/white-context.jpg":"/assets/images/products/honey-do-mug-006/white-context.webp","/assets/images/products/honey-do-mug-006/white-front.jpg":"/assets/images/products/honey-do-mug-006/white-front.webp","/assets/images/products/honey-do-mug-006/white-left.jpg":"/assets/images/products/honey-do-mug-006/white-left.webp","/assets/images/products/honey-do-mug-007/white-back.jpg":"/assets/images/products/shared/back-39b582ec6598.webp","/assets/images/products/honey-do-mug-007/white-context.jpg":"/assets/images/products/shared/white-context-9f44d8f5a76b.webp","/assets/images/products/honey-do-mug-007/white-front.jpg":"/assets/images/products/shared/white-front-828c54a6c7c3.webp","/assets/images/products/honey-do-mug-007/white-left.jpg":"/assets/images/products/shared/white-left-1c0c80b825bc.webp","/assets/images/products/honey-do-mug-008/white-back.jpg":"/assets/images/products/shared/back-39b582ec6598.webp","/assets/images/products/honey-do-mug-008/white-context.jpg":"/assets/images/products/shared/white-context-9f44d8f5a76b.webp","/assets/images/products/honey-do-mug-008/white-front.jpg":"/assets/images/products/shared/white-front-828c54a6c7c3.webp","/assets/images/products/honey-do-mug-008/white-left.jpg":"/assets/images/products/shared/white-left-1c0c80b825bc.webp","/assets/images/products/honey-do-mug-009/white-back.jpg":"/assets/images/products/shared/back-39b582ec6598.webp","/assets/images/products/honey-do-mug-009/white-context.jpg":"/assets/images/products/honey-do-mug-009/white-context.webp","/assets/images/products/honey-do-mug-009/white-front.jpg":"/assets/images/products/honey-do-mug-009/white-front.webp","/assets/images/products/honey-do-mug-009/white-left.jpg":"/assets/images/products/honey-do-mug-009/white-left.webp","/assets/images/products/honey-do-mug-010/white-back.jpg":"/assets/images/products/shared/back-39b582ec6598.webp","/assets/images/products/honey-do-mug-010/white-context.jpg":"/assets/images/products/honey-do-mug-010/white-context.webp","/assets/images/products/honey-do-mug-010/white-front.jpg":"/assets/images/products/honey-do-mug-010/white-front.webp","/assets/images/products/honey-do-mug-010/white-left.jpg":"/assets/images/products/honey-do-mug-010/white-left.webp","/assets/images/products/honey-do-notebook-001/black-front.jpg":"/assets/images/products/honey-do-notebook-001/black-front.webp","/assets/images/products/honey-do-notebook-001/green-front.jpg":"/assets/images/products/honey-do-notebook-001/green-front.webp","/assets/images/products/honey-do-notebook-001/orange-back.jpg":"/assets/images/products/honey-do-notebook-001/orange-back.webp","/assets/images/products/honey-do-notebook-001/orange-front.jpg":"/assets/images/products/honey-do-notebook-001/orange-front.webp","/assets/images/products/honey-do-notebook-001/red-front.jpg":"/assets/images/products/honey-do-notebook-001/red-front.webp","/assets/images/products/honey-do-notebook-001/yellow-front.jpg":"/assets/images/products/honey-do-notebook-001/yellow-front.webp","/assets/images/products/honey-do-tblr-001/project-h-back.jpg":"/assets/images/products/honey-do-tblr-001/project-h-back.webp","/assets/images/products/honey-do-tblr-001/project-h-front.jpg":"/assets/images/products/honey-do-tblr-001/project-h-front.webp","/assets/images/products/honey-do-tblr-001/project-h-full.jpg":"/assets/images/products/honey-do-tblr-001/project-h-full.webp","/assets/images/products/honey-do-tblr-001/shdm-back.jpg":"/assets/images/products/honey-do-tblr-001/shdm-back.webp","/assets/images/products/honey-do-tblr-001/shdm-front.jpg":"/assets/images/products/honey-do-tblr-001/shdm-front.webp","/assets/images/products/honey-do-tblr-001/shdm-full.jpg":"/assets/images/products/honey-do-tblr-001/shdm-full.webp","/assets/images/products/honey-do-tblr-001/shdm-left.jpg":"/assets/images/products/honey-do-tblr-001/shdm-left.webp","/assets/images/products/honey-do-tblr-002/context.jpg":"/assets/images/products/honey-do-tblr-002/context.webp","/assets/images/products/honey-do-tblr-002/front.jpg":"/assets/images/products/honey-do-tblr-002/front.webp","/assets/images/products/honey-do-tblr-002/left.jpg":"/assets/images/products/honey-do-tblr-002/left.webp","/assets/images/products/honey-do-tblr-002/open.jpg":"/assets/images/products/honey-do-tblr-002/open.webp","/assets/images/products/honey-do-tblr-002/right.jpg":"/assets/images/products/honey-do-tblr-002/right.webp","/assets/images/products/honey-do-tblr-003/back-can.jpg":"/assets/images/products/shared/back-can-4b562e3843bc.webp","/assets/images/products/honey-do-tblr-003/back.jpg":"/assets/images/products/shared/back-c95a375c2f5a.webp","/assets/images/products/honey-do-tblr-003/bottom.jpg":"/assets/images/products/honey-do-tblr-003/bottom.webp","/assets/images/products/honey-do-tblr-003/context.jpg":"/assets/images/products/honey-do-tblr-003/context.webp","/assets/images/products/honey-do-tblr-003/front-can.jpg":"/assets/images/products/honey-do-tblr-003/front-can.webp","/assets/images/products/honey-do-tblr-003/front.jpg":"/assets/images/products/honey-do-tblr-003/front.webp","/assets/images/products/honey-do-tblr-003/left.jpg":"/assets/images/products/honey-do-tblr-003/left.webp","/assets/images/products/honey-do-tblr-004/context.jpg":"/assets/images/products/honey-do-tblr-004/context.webp","/assets/images/products/honey-do-tblr-004/front.jpg":"/assets/images/products/honey-do-tblr-004/front.webp","/assets/images/products/honey-do-tblr-004/left.jpg":"/assets/images/products/honey-do-tblr-004/left.webp","/assets/images/products/honey-do-tblr-004/open.jpg":"/assets/images/products/honey-do-tblr-004/open.webp","/assets/images/products/honey-do-tblr-004/right.jpg":"/assets/images/products/honey-do-tblr-004/right.webp","/assets/images/products/honey-do-tblr-005/context.jpg":"/assets/images/products/honey-do-tblr-005/context.webp","/assets/images/products/honey-do-tblr-005/front.jpg":"/assets/images/products/honey-do-tblr-005/front.webp","/assets/images/products/honey-do-tblr-005/left.jpg":"/assets/images/products/honey-do-tblr-005/left.webp","/assets/images/products/honey-do-tblr-005/open.jpg":"/assets/images/products/honey-do-tblr-005/open.webp","/assets/images/products/honey-do-tblr-005/right.jpg":"/assets/images/products/honey-do-tblr-005/right.webp","/assets/images/products/honey-do-tblr-006/back-can.jpg":"/assets/images/products/shared/back-can-4b562e3843bc.webp","/assets/images/products/honey-do-tblr-006/back.jpg":"/assets/images/products/shared/back-c95a375c2f5a.webp","/assets/images/products/honey-do-tblr-006/bottom.jpg":"/assets/images/products/honey-do-tblr-006/bottom.webp","/assets/images/products/honey-do-tblr-006/context.jpg":"/assets/images/products/honey-do-tblr-006/context.webp","/assets/images/products/honey-do-tblr-006/front-can.jpg":"/assets/images/products/honey-do-tblr-006/front-can.webp","/assets/images/products/honey-do-tblr-006/front.jpg":"/assets/images/products/honey-do-tblr-006/front.webp","/assets/images/products/honey-do-tblr-006/left.jpg":"/assets/images/products/honey-do-tblr-006/left.webp","/assets/images/products/honey-do-tblr-007/back-can.jpg":"/assets/images/products/shared/back-can-4b562e3843bc.webp","/assets/images/products/honey-do-tblr-007/back.jpg":"/assets/images/products/shared/back-c95a375c2f5a.webp","/assets/images/products/honey-do-tblr-007/bottom.jpg":"/assets/images/products/honey-do-tblr-007/bottom.webp","/assets/images/products/honey-do-tblr-007/context.jpg":"/assets/images/products/honey-do-tblr-007/context.webp","/assets/images/products/honey-do-tblr-007/front-can.jpg":"/assets/images/products/honey-do-tblr-007/front-can.webp","/assets/images/products/honey-do-tblr-007/front.jpg":"/assets/images/products/honey-do-tblr-007/front.webp","/assets/images/products/honey-do-tblr-007/left.jpg":"/assets/images/products/honey-do-tblr-007/left.webp","/assets/images/products/the-grow-club-001/clay-back.jpg":"/assets/images/products/the-grow-club-001/clay-back.webp","/assets/images/products/the-grow-club-001/clay-context.jpg":"/assets/images/products/the-grow-club-001/clay-context.webp","/assets/images/products/the-grow-club-001/clay-front.jpg":"/assets/images/products/the-grow-club-001/clay-front.webp","/assets/images/products/the-grow-club-001/green-back.jpg":"/assets/images/products/the-grow-club-001/green-back.webp","/assets/images/products/the-grow-club-001/green-context.jpg":"/assets/images/products/the-grow-club-001/green-context.webp","/assets/images/products/the-grow-club-001/green-front.jpg":"/assets/images/products/the-grow-club-001/green-front.webp","/assets/images/products/the-grow-club-001/grey-back.jpg":"/assets/images/products/the-grow-club-001/grey-back.webp","/assets/images/products/the-grow-club-001/grey-context.jpg":"/assets/images/products/the-grow-club-001/grey-context.webp","/assets/images/products/the-grow-club-001/grey-front.jpg":"/assets/images/products/the-grow-club-001/grey-front.webp","/assets/images/products/the-grow-club-001/mauve-front.jpg":"/assets/images/products/the-grow-club-001/mauve-front.webp","/assets/images/products/the-grow-club-001/muave-back.jpg":"/assets/images/products/the-grow-club-001/muave-back.webp","/assets/images/products/the-grow-club-001/muave-context.jpg":"/assets/images/products/the-grow-club-001/muave-context.webp","/assets/images/products/the-grow-club-001/olive-back.jpg":"/assets/images/products/the-grow-club-001/olive-back.webp","/assets/images/products/the-grow-club-001/olive-collar.jpg":"/assets/images/products/the-grow-club-001/olive-collar.webp","/assets/images/products/the-grow-club-001/olive-front.jpg":"/assets/images/products/the-grow-club-001/olive-front.webp","/assets/images/products/the-grow-club-001/red-back.jpg":"/assets/images/products/the-grow-club-001/red-back.webp","/assets/images/products/the-grow-club-001/red-context.jpg":"/assets/images/products/the-grow-club-001/red-context.webp","/assets/images/products/the-grow-club-001/red-front.jpg":"/assets/images/products/the-grow-club-001/red-front.webp","/assets/images/products/the-grow-club-001/stone-back.jpg":"/assets/images/products/the-grow-club-001/stone-back.webp","/assets/images/products/the-grow-club-001/stone-context.jpg":"/assets/images/products/the-grow-club-001/stone-context.webp","/assets/images/products/the-grow-club-001/stone-front.jpg":"/assets/images/products/the-grow-club-001/stone-front.webp","/assets/images/products/the-grow-club-001/tan-back.jpg":"/assets/images/products/the-grow-club-001/tan-back.webp","/assets/images/products/the-grow-club-001/tan-collar.jpg":"/assets/images/products/the-grow-club-001/tan-collar.webp","/assets/images/products/the-grow-club-001/tan-front.jpg":"/assets/images/products/the-grow-club-001/tan-front.webp","/assets/images/products/the-grow-club-002/brown-context.jpg":"/assets/images/products/the-grow-club-002/brown-context.webp","/assets/images/products/the-grow-club-002/brown-front.jpg":"/assets/images/products/the-grow-club-002/brown-front.webp","/assets/images/products/the-grow-club-002/clay-context.jpg":"/assets/images/products/the-grow-club-002/clay-context.webp","/assets/images/products/the-grow-club-002/clay-front.jpg":"/assets/images/products/the-grow-club-002/clay-front.webp","/assets/images/products/the-grow-club-002/grey-front.jpg":"/assets/images/products/the-grow-club-002/grey-front.webp","/assets/images/products/the-grow-club-002/stone-front.jpg":"/assets/images/products/the-grow-club-002/stone-front.webp","/assets/images/products/the-grow-club-002/tan-front.jpg":"/assets/images/products/the-grow-club-002/tan-front.webp","/assets/images/products/the-grow-club-003/white-close.jpg":"/assets/images/products/the-grow-club-003/white-close.webp","/assets/images/products/the-grow-club-003/white-context.jpg":"/assets/images/products/the-grow-club-003/white-context.webp","/assets/images/products/the-grow-club-003/white-front.jpg":"/assets/images/products/the-grow-club-003/white-front.webp","/assets/images/products/the-grow-club-004/almond-back.jpg":"/assets/images/products/the-grow-club-004/almond-back.webp","/assets/images/products/the-grow-club-004/almond-front.jpg":"/assets/images/products/the-grow-club-004/almond-front.webp","/assets/images/products/the-grow-club-004/almond-left.jpg":"/assets/images/products/the-grow-club-004/almond-left.webp","/assets/images/products/the-grow-club-004/green-back.jpg":"/assets/images/products/the-grow-club-004/green-back.webp","/assets/images/products/the-grow-club-004/green-front.jpg":"/assets/images/products/the-grow-club-004/green-front.webp","/assets/images/products/the-grow-club-004/green-left.jpg":"/assets/images/products/the-grow-club-004/green-left.webp","/assets/images/products/the-grow-club-004/red-back.jpg":"/assets/images/products/the-grow-club-004/red-back.webp","/assets/images/products/the-grow-club-004/red-front.jpg":"/assets/images/products/the-grow-club-004/red-front.webp","/assets/images/products/the-grow-club-004/red-left.jpg":"/assets/images/products/the-grow-club-004/red-left.webp","/assets/images/products/the-grow-club-005/back.jpg":"/assets/images/products/the-grow-club-005/back.webp","/assets/images/products/the-grow-club-005/context.jpg":"/assets/images/products/the-grow-club-005/context.webp","/assets/images/products/the-grow-club-005/front.jpg":"/assets/images/products/the-grow-club-005/front.webp","/assets/images/products/the-grow-club-005/girl.jpg":"/assets/images/products/the-grow-club-005/girl.webp"});

  function resolveCartImage(value) {
    if (typeof value !== "string" || !value) return value;
    try {
      const url = new URL(value, window.location.origin + "/");
      if (url.origin !== window.location.origin) return value;
      const path = decodeURIComponent(url.pathname);
      const target = Object.prototype.hasOwnProperty.call(LEGACY_CART_IMAGES, path) ? LEGACY_CART_IMAGES[path] : null;
      return target ? target + url.search + url.hash : value;
    } catch (error) {
      return value;
    }
  }

  function getCart() {
    const storedCart =
      localStorage.getItem(CART_STORAGE_KEY);

    if (!storedCart) {
      return [];
    }

    try {
      return JSON.parse(storedCart);
    } catch (error) {
      console.error(
        "Unable to parse cart data:",
        error
      );

      return [];
    }
  }
  
  /* =======================================================
   Checkout Page
   ======================================================= */

const checkoutSubmit =
  document.querySelector("#checkout-submit");

const checkoutSummaryItems =
  document.querySelector("#checkout-summary-items");

const checkoutSummarySubtotal =
  document.querySelector("#checkout-summary-subtotal");


function renderCheckoutSummary() {
  if (
    !checkoutSummaryItems ||
    !checkoutSummarySubtotal
  ) {
    return;
  }

  const cart = getCart();

  if (cart.length === 0) {
    checkoutSummaryItems.innerHTML =
      '<p class="checkout-summary__empty">Your cart is empty.</p>';

    checkoutSummarySubtotal.textContent =
      "$0.00";

    if (checkoutSubmit) {
      checkoutSubmit.disabled = true;
    }

    return;
  }

  let subtotal = 0;

  checkoutSummaryItems.innerHTML =
    cart.map(function (item) {
      const quantity =
        Number(item.quantity) || 0;

      const price =
        Number(item.price) || 0;

      subtotal +=
        price * quantity;

return `
  <div class="checkout-summary-item">

    <a
      href="${item.url || "#"}"
      class="checkout-summary-item__image"
      aria-label="${item.title || "View product"}"
    >
      <img
        src="${resolveCartImage(item.image) || ""}"
        alt="${item.title || "Product"}"
      >
    </a>

    <div class="checkout-summary-item__details">

      <a
        href="${item.url || "#"}"
        class="checkout-summary-item__title"
      >
        ${item.title || "Product"}
      </a>

      <span>
        ${item.options?.color || item.color || ""}
        ${
          (item.options?.color || item.color) &&
          (item.options?.size || item.size)
            ? " / "
            : ""
        }
        ${item.options?.size || item.size || ""}
      </span>

      <span>
        Qty: ${quantity}
      </span>

    </div>

    <strong class="checkout-summary-item__price">
      ${formatMoney(price * quantity)}
    </strong>

  </div>
`;
    }).join("");

  checkoutSummarySubtotal.textContent =
    formatMoney(subtotal);
}


if (checkoutSubmit) {
  renderCheckoutSummary();

  checkoutSubmit.addEventListener(
    "click",
    function () {
      const cart = getCart();

      if (
        window.JekyllCommerceCheckout &&
        typeof window.JekyllCommerceCheckout.start ===
          "function"
      ) {
        window.JekyllCommerceCheckout.start(
          cart
        );
      }
    }
  );
}


  function saveCart(cart) {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(cart)
    );

    renderCart();
  }


	function getCartItemKey(product) {
	  return product.sku || [
		product.productId || product.url,
		product.color || "",
		product.size || ""
	  ].join("|");
	}


  function formatMoney(value) {
    return "$" + Number(value).toFixed(2);
  }


  /* =======================================================
     Mobile Navigation
     ======================================================= */

  const toggle =
    document.querySelector(".mobile-nav-toggle");

  const navigation =
    document.querySelector(".main-navigation");

  if (toggle && navigation) {
    toggle.addEventListener("click", function () {

      const isOpen =
        toggle.getAttribute("aria-expanded") === "true";

      toggle.setAttribute(
        "aria-expanded",
        String(!isOpen)
      );

      navigation.classList.toggle("is-open");

      document.body.classList.toggle("nav-open");

    });
  }


  /* Shop collections dropdown */
  const shopDropdown = document.querySelector(".nav-dropdown");
  const shopToggle = shopDropdown?.querySelector(".nav-dropdown__toggle");
  const closeShopDropdown = function () { if (!shopDropdown || !shopToggle) return; shopDropdown.classList.remove("is-open"); shopToggle.setAttribute("aria-expanded", "false"); };
  if (shopDropdown && shopToggle) {
    shopDropdown.querySelector(".nav-dropdown__heading > a")?.addEventListener("click", function (event) { if (window.matchMedia("(max-width: 900px)").matches) { event.preventDefault(); const isOpen = shopDropdown.classList.toggle("is-open"); shopToggle.setAttribute("aria-expanded", String(isOpen)); } });
    shopToggle.addEventListener("click", function () { const isOpen = shopDropdown.classList.toggle("is-open"); shopToggle.setAttribute("aria-expanded", String(isOpen)); });
    document.addEventListener("click", function (event) { if (!shopDropdown.contains(event.target)) closeShopDropdown(); });
    document.addEventListener("keydown", function (event) { if (event.key === "Escape") { closeShopDropdown(); if (shopDropdown.contains(document.activeElement)) shopToggle.focus(); } });
    document.querySelector(".mobile-nav-toggle")?.addEventListener("click", function () { if (this.getAttribute("aria-expanded") === "false") closeShopDropdown(); });
  }
  /* Nested Collections submenu */
  const collectionsSubmenu = document.querySelector(".nav-subdropdown");
  const collectionsToggle = collectionsSubmenu?.querySelector(".nav-subdropdown__toggle");
  const closeCollectionsSubmenu = function () { if (!collectionsSubmenu || !collectionsToggle) return; collectionsSubmenu.classList.remove("is-open"); collectionsToggle.setAttribute("aria-expanded", "false"); };
  if (collectionsSubmenu && collectionsToggle) {
    collectionsToggle.addEventListener("click", function (event) { event.stopPropagation(); const isOpen = collectionsSubmenu.classList.toggle("is-open"); collectionsToggle.setAttribute("aria-expanded", String(isOpen)); });
    collectionsSubmenu.querySelector(".nav-subdropdown__heading")?.addEventListener("click", function (event) { if (event.target.closest("button")) return; const isOpen = collectionsSubmenu.classList.toggle("is-open"); collectionsToggle.setAttribute("aria-expanded", String(isOpen)); });
    document.addEventListener("click", function (event) { if (!collectionsSubmenu.contains(event.target)) closeCollectionsSubmenu(); });
    document.addEventListener("keydown", function (event) { if (event.key === "Escape") closeCollectionsSubmenu(); });
    shopToggle?.addEventListener("click", function () { if (!shopDropdown.classList.contains("is-open")) closeCollectionsSubmenu(); });
  }

  /* =======================================================
     Cart Drawer
     ======================================================= */

  const cartButton =
    document.querySelector("#cart-button");

  const cartDrawer =
    document.querySelector("#cart-drawer");

  const cartClose =
    document.querySelector("#cart-drawer-close");

  const cartOverlay =
    document.querySelector("#cart-overlay");


  function openCart() {
    if (!cartDrawer || !cartOverlay) {
      return;
    }

    cartDrawer.classList.add("is-open");

    cartDrawer.setAttribute(
      "aria-hidden",
      "false"
    );

    cartButton?.setAttribute(
      "aria-expanded",
      "true"
    );

    cartOverlay.hidden = false;

    requestAnimationFrame(function () {
      cartOverlay.classList.add("is-visible");
    });

    document.body.classList.add("cart-open");
  }


  function closeCart() {
    if (!cartDrawer || !cartOverlay) {
      return;
    }

    cartDrawer.classList.remove("is-open");

    cartDrawer.setAttribute(
      "aria-hidden",
      "true"
    );

    cartButton?.setAttribute(
      "aria-expanded",
      "false"
    );

    cartOverlay.classList.remove("is-visible");

    document.body.classList.remove("cart-open");

    window.setTimeout(function () {
      cartOverlay.hidden = true;
    }, 250);
  }


  cartButton?.addEventListener(
    "click",
    openCart
  );

  cartClose?.addEventListener(
    "click",
    closeCart
  );

  cartOverlay?.addEventListener(
    "click",
    closeCart
  );

  document.addEventListener(
    "keydown",
    function (event) {

      if (event.key === "Escape") {
        closeCart();
      }

    }
  );


  /* =======================================================
     Product Gallery
     ======================================================= */

  const mainImage =
    document.querySelector("#product-main-image");

  const thumbnails =
    document.querySelectorAll(".product-gallery__thumb");

  thumbnails.forEach(function (thumbnail) {

    thumbnail.addEventListener("click", function () {

      const newImage =
        thumbnail.getAttribute("data-image");

      if (mainImage && newImage) {
        mainImage.src = newImage;
      }

      thumbnails.forEach(function (item) {
        item.classList.remove("is-active");
      });

      thumbnail.classList.add("is-active");

    });

  });


     /* =======================================================
     Product Variants
     ======================================================= */

  let commerceProduct = null;

  const selectedOptions = {};

  const optionButtons =
    document.querySelectorAll(
      ".product-option-value"
    );

  const commerceData =
    document.querySelector(
      "#product-commerce-data"
    );

  const currentPrice =
    document.querySelector(
      "#product-current-price"
    );


  if (commerceData) {
    try {
      commerceProduct =
        JSON.parse(
          commerceData.textContent
        );
    } catch (error) {
      console.error(
        "Unable to parse product commerce data:",
        error
      );
    }
  }


  function getVariantKey(
    options = selectedOptions
  ) {
    if (
      !commerceProduct ||
      !Array.isArray(
        commerceProduct.option_names
      )
    ) {
      return "";
    }

    return commerceProduct.option_names
      .map(function (optionName) {
        return (
          options[
            optionName
          ] || ""
        );
      })
      .join("||");
  }


  function allOptionsSelected() {
    if (
      !commerceProduct ||
      !Array.isArray(
        commerceProduct.option_names
      )
    ) {
      return false;
    }

    return commerceProduct.option_names
      .every(function (optionName) {
        return Boolean(
          selectedOptions[
            optionName
          ]
        );
      });
  }


  function getSelectedVariant() {
    if (
      !commerceProduct ||
      !commerceProduct.variant_index
    ) {
      return null;
    }

    if (
      commerceProduct.option_names
        ?.length > 0 &&
      !allOptionsSelected()
    ) {
      return null;
    }

    const key =
      getVariantKey();

    return (
      commerceProduct.variant_index[
        key
      ] ||
      null
    );
  }


  function variantMatchesOptions(
    variant,
    options
  ) {
    const variantOptions =
      variant.options || {};

    return Object.keys(
      options
    ).every(
      function (optionName) {
        return (
          String(
            variantOptions[
              optionName
            ] ?? ""
          ) ===
          String(
            options[
              optionName
            ] ?? ""
          )
        );
      }
    );
  }


  function optionValueCanProduceAvailableVariant(
    optionName,
    optionValue
  ) {
    if (
      !commerceProduct ||
      !Array.isArray(
        commerceProduct.variants
      )
    ) {
      return false;
    }

    const candidateOptions = {
      ...selectedOptions,
      [optionName]:
        optionValue
    };

    return commerceProduct.variants
      .some(
        function (variant) {
          return (
            variant.available ===
              true &&
            variantMatchesOptions(
              variant,
              candidateOptions
            )
          );
        }
      );
  }


  function updateOptionAvailability() {
    optionButtons.forEach(
      function (button) {
        const optionName =
          button.getAttribute(
            "data-option"
          );

        const optionValue =
          button.getAttribute(
            "data-value"
          );

        if (
          !optionName ||
          !optionValue
        ) {
          return;
        }

        /*
         * When evaluating a button, ignore the
         * currently selected value for that same
         * option. This lets the customer switch
         * between valid values instead of the
         * current selection locking the group.
         */
        const previousValue =
          selectedOptions[
            optionName
          ];

        delete selectedOptions[
          optionName
        ];

        const available =
          optionValueCanProduceAvailableVariant(
            optionName,
            optionValue
          );

        if (
          previousValue !==
          undefined
        ) {
          selectedOptions[
            optionName
          ] = previousValue;
        }

        button.disabled =
          !available;

        button.classList.toggle(
          "is-unavailable",
          !available
        );

        button.setAttribute(
          "aria-disabled",
          available
            ? "false"
            : "true"
        );
      }
    );
  }


  function updateVariantPrice() {
    if (!currentPrice) {
      return;
    }

    const variant =
      getSelectedVariant();

    const price =
      variant?.price ??
      commerceProduct?.price;

    if (
      price === undefined ||
      price === null
    ) {
      return;
    }

    currentPrice.textContent =
      formatMoney(price);
  }


  optionButtons.forEach(
    function (button) {

      button.addEventListener(
        "click",
        function () {

          if (
            button.disabled ||
            button.classList.contains(
              "is-unavailable"
            )
          ) {
            return;
          }

          const optionName =
            button.getAttribute(
              "data-option"
            );

          const optionValue =
            button.getAttribute(
              "data-value"
            );

          if (
            !optionName ||
            !optionValue
          ) {
            return;
          }


          selectedOptions[
            optionName
          ] = optionValue;


          document
            .querySelectorAll(
              `.product-option-value[data-option="${optionName}"]`
            )
            .forEach(
              function (item) {
                item.classList.remove(
                  "is-selected"
                );
              }
            );


          button.classList.add(
            "is-selected"
          );


          const label =
            document.querySelector(
              `[data-selected-option="${optionName}"]`
            );

          if (label) {
            label.textContent =
              optionValue;
          }


          updateOptionAvailability();
          updateVariantPrice();

        }
      );

    }
  );


  updateOptionAvailability();
  updateVariantPrice();
  /* =======================================================
     Product Quantity
     ======================================================= */

  const quantityInput =
    document.querySelector("#product-quantity");

  const quantityMinus =
    document.querySelector("#quantity-minus");

  const quantityPlus =
    document.querySelector("#quantity-plus");


  if (
    quantityInput &&
    quantityMinus &&
    quantityPlus
  ) {

    quantityMinus.addEventListener(
      "click",
      function () {

        let quantity =
          parseInt(quantityInput.value, 10) || 1;

        quantity = Math.max(
          1,
          quantity - 1
        );

        quantityInput.value = quantity;

      }
    );


    quantityPlus.addEventListener(
      "click",
      function () {

        let quantity =
          parseInt(quantityInput.value, 10) || 1;

		quantity = Math.min(
		  MAX_QUANTITY,
		  quantity + 1
		);

        quantityInput.value = quantity;

      }
    );

  }


   /* =======================================================
     Add To Cart
     ======================================================= */

  const addToCartButton =
    document.querySelector(
      "#add-to-cart"
    );

  const productMessage =
    document.querySelector(
      "#product-message"
    );


  if (addToCartButton) {

    addToCartButton.addEventListener(
      "click",
      function () {

        if (
          commerceProduct?.option_names
            ?.length > 0 &&
          !allOptionsSelected()
        ) {

          const missingOption =
            commerceProduct.option_names
              .find(
                function (optionName) {
                  return !selectedOptions[
                    optionName
                  ];
                }
              );


          if (productMessage) {

            productMessage.textContent =
              `Please select ${missingOption}.`;

            productMessage.className =
              "product-message is-error";
          }

          return;
        }


        const selectedVariant =
          getSelectedVariant();


        if (
		  !selectedVariant ||
		  selectedVariant.available !== true
		) {

          if (productMessage) {

            productMessage.textContent =
              "This product combination is unavailable.";

            productMessage.className =
              "product-message is-error";
          }

          return;
        }


        const product = {

          productId:
            addToCartButton.dataset
              .productId,

          sku:
            selectedVariant.sku,

          title:
            addToCartButton.dataset
              .productTitle,

          price:
            Number(
              selectedVariant.price
            ),

          url:
            addToCartButton.dataset
              .productUrl,

          image:
            addToCartButton.dataset
              .productImage,

          options:
            {
              ...selectedOptions
            },

          color:
            selectedOptions.color ||
            null,

          size:
            selectedOptions.size ||
            null,

		quantity:
		  Math.min(
			MAX_QUANTITY,
			Math.max(
			  1,
			  parseInt(
				quantityInput?.value ||
				"1",
				10
			  ) || 1
			)
		  )

        };


        const cart =
          getCart();

        const productKey =
          getCartItemKey(
            product
          );

        const existingItem =
          cart.find(
            function (item) {

              return (
                getCartItemKey(
                  item
                ) ===
                productKey
              );

            }
          );


		if (existingItem) {

		  existingItem.quantity =
			Math.min(
			  MAX_QUANTITY,
			  existingItem.quantity +
				product.quantity
			);

          existingItem.title =
            product.title;

          existingItem.price =
            product.price;

          existingItem.image =
            product.image;

          existingItem.url =
            product.url;

          existingItem.options =
            product.options;

          existingItem.color =
            product.color;

          existingItem.size =
            product.size;

        } else {

          cart.push(
            product
          );

        }


        saveCart(
          cart
        );


        if (productMessage) {

          productMessage.textContent =
            "Added to cart.";

          productMessage.className =
            "product-message is-success";
        }


        openCart();

      }
    );

  }

  /* =======================================================
     Cart Rendering
     ======================================================= */

  function renderCart() {

    const cart = getCart();

    const cartItems =
      document.querySelector("#cart-items");

    const cartEmpty =
      document.querySelector("#cart-empty");

    const cartFooter =
      document.querySelector("#cart-footer");

    const cartSubtotal =
      document.querySelector("#cart-subtotal");

    const cartCount =
      document.querySelector("#cart-count");


    const totalQuantity =
      cart.reduce(function (total, item) {
        return total + item.quantity;
      }, 0);


    if (cartCount) {
      cartCount.textContent =
        totalQuantity;
    }


    if (!cartItems) {
      return;
    }


    cartItems.innerHTML = "";


    if (cart.length === 0) {

      if (cartEmpty) {
        cartEmpty.style.display = "flex";
      }

      if (cartFooter) {
        cartFooter.style.display = "none";
      }

      return;
    }


    if (cartEmpty) {
      cartEmpty.style.display = "none";
    }

    if (cartFooter) {
      cartFooter.style.display = "block";
    }


    let subtotal = 0;


    cart.forEach(function (item, index) {

      subtotal +=
        item.price * item.quantity;


      const itemElement =
        document.createElement("div");

      itemElement.className =
        "cart-item";


      const details =
        document.createElement("div");


      const title =
        document.createElement("div");

      title.className =
        "cart-item__title";

      title.textContent =
        item.title;


      const meta =
        document.createElement("div");

      meta.className =
        "cart-item__meta";

      const optionValues =
        item.options
          ? Object.values(
              item.options
            )
          : [
              item.color,
              item.size
            ];


      meta.textContent =
        optionValues
          .filter(Boolean)
          .join(" / ");


      const price =
        document.createElement("div");

      price.className =
        "cart-item__price";

      price.textContent =
        formatMoney(
          item.price * item.quantity
        );


      const controls =
        document.createElement("div");

      controls.className =
        "cart-item__controls";


      const quantity =
        document.createElement("div");

      quantity.className =
        "cart-item__quantity";


      const decreaseButton =
        document.createElement("button");

      decreaseButton.type =
        "button";

      decreaseButton.textContent =
        "\u2212";

      decreaseButton.setAttribute(
        "aria-label",
        "Decrease quantity"
      );


      const quantityValue =
        document.createElement("span");

      quantityValue.textContent =
        item.quantity;


      const increaseButton =
        document.createElement("button");

      increaseButton.type =
        "button";

      increaseButton.textContent =
        "+";

      increaseButton.setAttribute(
        "aria-label",
        "Increase quantity"
      );


      decreaseButton.addEventListener(
        "click",
        function () {

          const updatedCart =
            getCart();

          updatedCart[index].quantity -= 1;

          if (
            updatedCart[index].quantity <= 0
          ) {
            updatedCart.splice(index, 1);
          }

          saveCart(updatedCart);

        }
      );


      increaseButton.addEventListener(
        "click",
        function () {

          const updatedCart =
            getCart();

          updatedCart[index].quantity =
		  Math.min(
			MAX_QUANTITY,
			updatedCart[index].quantity + 1
		  );

          saveCart(updatedCart);

        }
      );


      quantity.append(
        decreaseButton,
        quantityValue,
        increaseButton
      );


      const removeButton =
        document.createElement("button");

      removeButton.type =
        "button";

      removeButton.className =
        "cart-item__remove";

      removeButton.textContent =
        "Remove";


      removeButton.addEventListener(
        "click",
        function () {

          const updatedCart =
            getCart();

          updatedCart.splice(
            index,
            1
          );

          saveCart(updatedCart);

        }
      );


      controls.append(
        quantity,
        removeButton
      );


      details.append(
        title,
        meta,
        price,
        controls
      );
		const imageWrap =
		  document.createElement("a");

		imageWrap.className =
		  "cart-item__image";

		imageWrap.href =
		  item.url;

		const image =
		  document.createElement("img");

		image.src =
		  resolveCartImage(item.image) || "";

		image.alt =
		  item.title;

		imageWrap.append(image);

		itemElement.append(
		  imageWrap,
		  details
		);

      cartItems.append(itemElement);

    });


    if (cartSubtotal) {
      cartSubtotal.textContent =
        formatMoney(subtotal);
    }

  }

  /* =======================================================
     Initial Render
     ======================================================= */

  renderCart();

});
