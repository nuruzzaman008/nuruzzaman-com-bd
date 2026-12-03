---
slug: yqarch-autocad-2027-product-workflow
title: AutoCAD 2027-এর জন্য YQArch পণ্য, লাইসেন্স, installer ও নিরাপদ download ব্যবস্থাপনা
title_en: Managing a YQArch AutoCAD 2027 product, licence and secure installer delivery
excerpt: Product page থেকে variant, দাম, private installer, machine activation এবং version update কীভাবে সুশৃঙ্খলভাবে পরিচালনা করা যায়—তার পূর্ণ বাংলা নির্দেশিকা।
excerpt_en: A complete guide to product-local variants, pricing, private installers, activation and version updates for an AutoCAD software product.
categories: engineering-software|autocad-productivity
funnel_stage: consideration
search_intent: commercial
publish: false
meta_description: AutoCAD 2027-এর YQArch product page-এ licence variant, price, private installer, checksum, activation এবং version update পরিচালনার পূর্ণ বাংলা গাইড।
---

## ভূমিকা

একটি AutoCAD plugin বিক্রি করার সময় শুধু একটি EXE ফাইল upload করলেই কাজ শেষ হয় না। ক্রেতাকে কী কিনতে দেওয়া হবে, কতটি কম্পিউটারে চালানো যাবে, কোন account-এর সঙ্গে licence যুক্ত হবে, installer কোথা থেকে আসবে, কোন version সক্রিয় থাকবে এবং পুরোনো version কীভাবে সামলানো হবে—এই সবগুলো সিদ্ধান্ত একই workflow-এর অংশ। কোনো একটি অংশ অস্পষ্ট থাকলে customer payment করার পর download পেতে পারেন না, installer পেলেও activation ব্যর্থ হতে পারে, অথবা support team-কে প্রতিটি order হাতে ধরে ঠিক করতে হতে পারে।

YQArch AutoCAD 2027-এর মতো software product-এর জন্য তাই product page-কে একটি সম্পূর্ণ commercial workspace হিসেবে দেখা দরকার। এখানে product-এর পরিচয়, variant, দাম, installer, checksum, release status এবং download entitlement একসঙ্গে পরিচালিত হবে। এই গাইডে সেই পদ্ধতিটি সহজ ভাষায় ব্যাখ্যা করা হলো। লক্ষ্য হলো—প্রতিটি product আলাদা নিয়মে পরিচালিত হবে, কিন্তু admin panel-এর workflow একই থাকবে।

## ১. Product page ও release page-এর পার্থক্য

Product page হলো customer-facing বাণিজ্যিক পৃষ্ঠা। এখানে product-এর নাম, সংক্ষিপ্ত বর্ণনা, feature, compatibility, licence option, মূল্য এবং checkout-এর পথ দেখা যায়। Customer এই পৃষ্ঠা দেখে সিদ্ধান্ত নেন এবং একটি variant cart-এ যোগ করেন।

Release page হলো installer delivery-এর staff-facing অংশ। সেখানে EXE, MSI বা ZIP private storage-এ রাখা হয়, server ফাইলটির SHA-256 checksum তৈরি করে, signing ও test status লেখা হয় এবং কোন product variant এই installer পাওয়ার যোগ্য তা নির্ধারণ করা হয়। Installer সাধারণত public folder-এ রাখা হয় না। কারণ public link হয়ে গেলে payment বা entitlement যাচাই না করেই যে কেউ ফাইলটি পেয়ে যেতে পারেন।

দুই পৃষ্ঠা আলাদা হওয়ার কারণ নিরাপত্তা নয় শুধু, ভবিষ্যৎ পরিচালনাও। Product-এর price বদলালেও installer অপরিবর্তিত থাকতে পারে। আবার নতুন AutoCAD version-এর installer এলে product-এর description একই রেখে নতুন release যোগ করা যায়। Product page-এ file upload ও price management একত্রে থাকলে admin-এর জন্য কাজ দ্রুত হয়, কিন্তু underlying delivery অবশ্যই private entitlement-এর মাধ্যমে হবে।

## ২. একটি product-এ variant কেন দরকার

একই software-এর আলাদা commercial option বোঝাতে variant ব্যবহার করা হয়। উদাহরণ হিসেবে একটি product-এর জন্য শুধু একটি Single machine licence থাকতে পারে। অন্য কোনো product-এ ভিন্ন device বা service tier থাকতে পারে। কোনো preset সব product-এর ওপর চাপিয়ে দেওয়া উচিত নয়, কারণ software-এর business model ভিন্ন হতে পারে।

Variant-এর একটি স্থির SKU থাকে। SKU-তে product ও edition-এর সংক্ষিপ্ত পরিচয় রাখা ভালো, যেমন `YQARCH-2027-SINGLE`। SKU পরে order, payment, invoice, entitlement এবং support audit-এ ব্যবহৃত হবে। একবার বিক্রি শুরু হলে SKU বদলানো উচিত নয়; product-এর নাম বা marketing text বদলানো গেলেও historical order যেন একই SKU-তে থাকে।

Variant-এ সাধারণত পাঁচ ধরনের তথ্য থাকে: নাম, SKU, device limit, active status এবং বর্তমান price। Device limit ১ হলে একই licence একবারে একটি verified computer-এ সক্রিয় হবে। Device binding server-side হলে customer অন্য computer-এ password দিলেই licence স্থানান্তর করতে পারবেন না; support workflow বা audited reset লাগতে পারে।

## ৩. YQArch-এর জন্য সরল licence structure

YQArch product-এর ক্ষেত্রে অতিরিক্ত 3-PC বা 5-PC option না রাখলে support ও entitlement সহজ হয়। একটি সাধারণ variant হতে পারে:

- নাম: Single machine licence
- SKU: `YQARCH-2027-SINGLE`
- Device limit: 1
- Sale price: ২,০০০ টাকা
- Regular price: ৩,৯০০ টাকা

এখানে regular price থাকলে customer discount দেখতে পাবেন। Regular price সব সময় sale price-এর চেয়ে বেশি হতে হবে। Price minor unit-এ server-এ সংরক্ষিত হলেও admin panel-এ পূর্ণ টাকা হিসেবে input দেওয়া হবে। Variant active থাকলেই sale-এর জন্য প্রস্তুত, কিন্তু price না থাকলে customer checkout করতে পারবেন না। এই অবস্থাটি ইচ্ছাকৃতভাবে “দাম প্রকাশ করা হয়নি” হিসেবে দেখানো উচিত; শূন্য টাকা দেখানো উচিত নয়।

ভবিষ্যতে যদি YQArch-এর office licence দরকার হয়, একই product page-এ নতুন variant যোগ করা যাবে। তখন আলাদা product তৈরি করার প্রয়োজন নেই, যদি feature, installer এবং legal terms একই থাকে। কিন্তু device limit, price, entitlement বা support policy আলাদা হলে নতুন variant ব্যবহার করা উচিত।

## ৪. Variant যোগ করার admin workflow

Admin panel-এ product খুলে “Product variants & installer” অংশে নতুন variant form দেখা যাবে। প্রথমে SKU লিখতে হবে। SKU-তে ছোট হাতের অক্ষর বা uppercase—যে নিয়ম নেওয়া হবে, সব product-এ একই নিয়ম রাখা ভালো। একই SKU দ্বিতীয়বার ব্যবহার করা যাবে না।

এরপর variant name লিখুন। Customer-facing নাম সহজ রাখুন, যেমন “Single machine licence”। PC limit জানা থাকলে ১ দিন। Price না জানলে variant তৈরি করা যায়, কিন্তু sale চালুর আগে price যোগ করতে হবে। Sale price ২,০০০ এবং regular price ৩,৯০০ দিলে server পুরোনো price history রেখে নতুন active price প্রকাশ করবে। এতে পরে price পরিবর্তন হলেও আগের order-এর receipt নষ্ট হবে না।

Variant তৈরি করার পরে browser refresh না করেও admin panel-এর notice থেকে বোঝা যাবে যে কাজটি সম্পন্ন হয়েছে। তবে final confirmation হিসেবে product page reload করে variant-এর SKU, device limit, active badge এবং price দেখা উচিত। কোনো API error হলে একই form বারবার submit না করে error message পড়ুন; duplicate SKU সাধারণত server প্রত্যাখ্যান করবে।

## ৫. Price management-এর নীতি

Price একটি commercial fact, তাই source code-এ hard-code করা উচিত নয়। Admin panel থেকেই price প্রকাশ করা ভালো। Sale price হলো বর্তমানে যে দাম customer দেবেন। Regular price ঐচ্ছিক; discount না দেখাতে চাইলে এটি খালি রাখা যায়। Regular price sale price-এর সমান বা কম হলে সিস্টেমকে save করতে দেওয়া উচিত নয়, কারণ এতে customer বিভ্রান্ত হবেন।

Price পরিবর্তনের সময় পুরোনো row মুছে ফেলা উচিত নয়। একটি নতুন active price row তৈরি করে আগের row-টি inactive করা উচিত। Order-এর সঙ্গে price snapshot রাখা হলে refund, invoice এবং dispute-এর সময় বোঝা যায় customer কোন দামে কিনেছিলেন। শুধু product page-এ দেখা বর্তমান price দেখে পুরোনো order পুনর্গঠন করা নিরাপদ নয়।

Currency একটিই রাখুন—এই setup-এ BDT। দশমিকের পরিবর্তে পূর্ণ টাকা input নেওয়া customer-এর জন্য সহজ। কিন্তু backend-এ minor unit ব্যবহার করলে rounding error কমে এবং payment gateway-এর amount-এর সঙ্গে মিল থাকে।

## ৬. Installer upload করার নিয়ম

Product page-এর installer form-এ name, slug, version এবং file দিতে হবে। Name customer ও staff দুজনের জন্য বোঝার মতো হওয়া উচিত, যেমন “YQArch AutoCAD 2027”। Slug ছোট হাতের অক্ষর, সংখ্যা ও hyphen দিয়ে লিখুন। Version ফাইলে থাকা build version-এর সঙ্গে মিলিয়ে দিন, যেমন `6.7.4`।

Installer `.exe`, `.msi` অথবা `.zip` হতে পারে। বড় ফাইল একটি request-এ পাঠালে shared hosting limit-এ ব্যর্থ হতে পারে, তাই upload অংশে ১ MB chunk ব্যবহার করা হয়। কোনো chunk ব্যর্থ হলে retry করা যায় এবং সম্পূর্ণ file আবার শুরু থেকে পাঠানোর দরকার হয় না। Upload হওয়ার পরে server ফাইলের bytes থেকে SHA-256 তৈরি করে; admin input থেকে checksum নেওয়া উচিত নয়।

Upload-এর আগে file name ও local checksum লিখে রাখুন। Upload-এর পরে admin panel-এ server checksum-এর সঙ্গে তুলনা করুন। দুই checksum এক না হলে installer publish করবেন না। File বদলালে পুরোনো private file সরিয়ে নতুন checksum তৈরি হয়; তাই replace করার সময় customer-কে release notes-এ পরিবর্তন জানানো দরকার।

## ৭. Installer private রাখার কারণ

Installer public `public/` folder, সাধারণ media library বা open bucket-এ রাখা উচিত নয়। Public file হলে login, payment এবং entitlement-এর নিয়ম কার্যত অকার্যকর হয়ে যাবে। Private disk-এ থাকা file customer-কে দেওয়ার আগে server account, fulfilled order, product variant, download validity এবং download count যাচাই করবে।

Public product page-এ EXE file-এর raw link না দেখিয়ে “কেনার পরে Account → Downloads থেকে download করুন” বলা উচিত। এতে search engine installer index করতে পারে না এবং random visitor file নিতে পারেন না। Customer payment সম্পন্ন করার পর fulfillment service entitlement তৈরি করলে account download page-এ release-এর নাম, version, file size ও checksum দেখা যাবে।

## ৮. Variant-এর সঙ্গে installer attach করা

একটি installer কোন variant-এর buyer পাবেন তা আলাদা করে attach করতে হয়। Product page-এর “Attach to active variants” action active variant-গুলোর সঙ্গে installer যুক্ত করে। YQArch-এর Single machine variant থাকলে এই action শুধু সেই variant-এ mapping তৈরি করবে। অপ্রয়োজনীয় tier না থাকলে তার জন্য কোনো mapping, price বা support rule তৈরি করারও দরকার হয় না।

Attach করার পরেও download স্বয়ংক্রিয়ভাবে public হওয়া উচিত নয়। Staff-কে file, checksum, version, signing status এবং test status পরীক্ষা করে “Download on” করতে হবে। File না থাকলে toggle disabled থাকবে। এতে ভুল release বা অসম্পূর্ণ upload customer order-এ চলে যাওয়ার ঝুঁকি কমে।

Mapping পরে বদলালে নতুন order-এ কোন installer দেওয়া হবে তা বদলাতে পারে; আগের fulfilled order-এ entitlement snapshot কীভাবে সংরক্ষিত আছে তা আগে যাচাই করুন। Release replacement এবং product variant change—দুটিকে একই কাজ ধরে নেওয়া উচিত নয়।

## ৯. Release notes ও test status

প্রতিটি installer-এর release notes-এ কমপক্ষে AutoCAD version, build number, known limitation, installation prerequisite এবং activation workflow লিখুন। উদাহরণ: “AutoCAD 2027 x64-এর জন্য তৈরি; AutoCAD বন্ধ রেখে setup চালান; website account দিয়ে activation করুন; অন্য computer-এ binding support verification ছাড়া স্থানান্তর করবেন না।”

Code signing status সত্য অনুযায়ী দিন। Signed না হলে Signed নির্বাচন করা যাবে না। Internal test সম্পন্ন হলে “Internally tested” ব্যবহার করুন; fresh customer PC-তে সম্পূর্ণ acceptance না হলে “Release tested” লিখবেন না। Test status marketing badge নয়; এটি support team-এর evidence trail।

Release notes-এ password, API secret, pairing code, private key, machine binding key বা customer token লিখবেন না। এগুলো log, screenshot বা public article-এও প্রকাশ করা নিরাপদ নয়।

## ১০. Customer-এর purchase থেকে download পর্যন্ত flow

Customer product page-এ এসে variant নির্বাচন করবেন। Variant active এবং price প্রকাশিত হলে cart-এ যোগ হবে। Checkout-এর পরে hosted payment page-এ payment হবে। Payment gateway-এর verified callback বা manual approval-এর পরে order fulfilled হবে। শুধু success URL-এ ফিরে আসা payment confirmation হিসেবে গ্রহণ করা উচিত নয়।

Fulfillment service order item-এর variant দেখে download asset খুঁজবে। সেই asset available, file present এবং entitlement rule মিলে গেলে DownloadEntitlement তৈরি হবে। Customer account-এ লগইন করে Account → Downloads page-এ installer দেখতে পাবেন। Download button প্রতিবার server-side entitlement যাচাই করবে; URL অনুমান করে file পাওয়া যাবে না।

একই account-এ licence ও installer entitlement আলাদা বিষয়। Customer software download করলেও AutoCAD activation-এর জন্য eligible licence, device limit এবং website confirmation দরকার হতে পারে। Installer পাওয়া মানেই machine active হয়েছে—এমন ধরে নেওয়া উচিত নয়।

## ১১. Installation ও activation নির্দেশনা

Customer প্রথমে AutoCAD সম্পূর্ণ বন্ধ করবেন। Download করা EXE-এর SHA-256 checksum release page-এর checksum-এর সঙ্গে মিলাবেন। Windows SmartScreen বা unsigned warning এলে file-এর source যাচাই না করে Run চাপবেন না। Installer কেবল official account থেকে download করা উচিত।

Installation শেষে AutoCAD স্বাভাবিকভাবে খুলুন; NETLOAD বা manual VLX loading দরকার হওয়া উচিত নয়, যদি bundle registration সঠিক থাকে। NB ONLINE বা product-এর Ribbon দেখা গেলে Connect Account command চালান। Browser-এ website login, eligible licence নির্বাচন এবং “Confirm my computer” ধাপ সম্পন্ন করুন। Website password AutoCAD command line-এ কখনো লিখবেন না।

Activation success-এর পরে Wallet বা Status window-তে account, licence, device status, last sync এবং available balance পরীক্ষা করুন। Device limit এক হলে দ্বিতীয় computer-এ একই licence ব্যবহার করলে server rejection স্বাভাবিক। Motherboard বদল, Windows reinstall বা hardware replacement-এর ক্ষেত্রে support-assisted reset দরকার হতে পারে।

## ১২. Version update ও rollback

নতুন version release করার সময় পুরোনো installer সঙ্গে সঙ্গে মুছে ফেলবেন না। নতুন release আলাদা slug ও version দিয়ে তৈরি করুন, যেমন `yqarch-autocad-2027-6-7-5`। প্রথমে internal test, তারপর selected customer বা support test, তারপর release publish করুন।

পুরোনো version disable করা business decision। পুরোনো version বন্ধ না করেও নতুন version recommend করা যায়। যদি security fix জরুরি হয়, release policy-তে minimum client version server-side enforce করা যেতে পারে; কিন্তু existing customer যেন হঠাৎ কাজ হারান না, সে জন্য grace period, notice এবং rollback plan থাকা দরকার।

Rollback করতে পুরোনো release file, checksum এবং notes সংরক্ষিত থাকতে হবে। Database order বা entitlement মুছে rollback করা যাবে না। শুধু download availability বা recommended version বদলানো নিরাপদ। Customer-এর wallet, licence বা payment history version update-এর কারণে পরিবর্তন করা উচিত নয়।

## ১৩. Admin audit ও permission

Variant তৈরি, price publish, installer upload, checksum পরিবর্তন, variant mapping এবং download toggle—প্রতিটি action audit log-এ রাখা ভালো। কে action করলেন, কখন করলেন, কোন product ও variant বদলাল, আগের এবং পরের মূল্য কী ছিল—এসব তথ্য support dispute-এ গুরুত্বপূর্ণ।

সব staff-কে product price বা download publish করার permission দেওয়া উচিত নয়। Content editor article লিখতে পারলেও payment price বা installer publish না করতে পারেন। Support user customer account দেখতে পারলেও private signing key, database বা wallet ledger-এ write access না পাওয়াই নিরাপদ। Super admin-এর MFA এবং session timeout সক্রিয় রাখা উচিত।

## ১৪. ভুল upload হলে কী করবেন

ভুল file upload হলে প্রথমে Download off করুন। Customer-কে ভুল file download করতে দেবেন না। তারপর release notes-এ incident note লিখে checksum পুনরায় তৈরি করুন। Replace file action পুরোনো private file সরালে backup বা support archive-এর অস্তিত্ব যাচাই করুন।

ভুল variant mapping হলে নতুন order-এর entitlement প্রভাবিত হতে পারে। Mapping বদলানোর আগে pending ও fulfilled order পরীক্ষা করুন। ইতিমধ্যে entitlement পাওয়া customer-এর জন্য support plan ঠিক করুন; নিঃশব্দে entitlement প্রত্যাহার করা উচিত নয়।

ভুল price publish হলে নতুন order হওয়ার আগে price সংশোধন করুন। যদি order হয়ে যায়, invoice snapshot, payment status ও refund policy দেখে সিদ্ধান্ত নিন। Price history মুছে ফেললে audit trail নষ্ট হবে।

## ১৫. Website content কীভাবে পরিষ্কার রাখবেন

Product page-এর title-এ product ও AutoCAD version স্পষ্ট লিখুন। Tagline-এ একটি বাক্যে value proposition দিন। Description-এ feature, compatibility, limitation, activation এবং support policy রাখুন। Article ও product page একে অপরের duplicate না হয়ে পরস্পরের দিকে link করুক।

SEO title ও meta description-এ “YQArch AutoCAD 2027” phrase স্বাভাবিকভাবে ব্যবহার করা যায়। কিন্তু keyword stuffing, অযাচাইকৃত “সব AutoCAD version supported” বা “unlimited” claim করা উচিত নয়। Product page-এ price প্রকাশ না করলে “contact for price” বা “দাম শিগগির প্রকাশ হবে” সৎভাবে দেখান।

Screenshot দিলে customer data, email, machine ID বা token balance blur করুন। Installer link, API origin, internal path, signing configuration বা admin endpoint article-এ লিখবেন না।

## ১৬. Customer support checklist

Support ticket এলে প্রথমে account email, order number, product SKU, AutoCAD version এবং installer checksum জিজ্ঞাসা করুন। Password বা OTP চাইবেন না। Customer-এর screenshot-এ private key, token, pairing code বা full machine ID থাকলে নিরাপদভাবে নতুন screenshot চাইতে হবে।

Download সমস্যা হলে entitlement status, release availability, payment fulfillment ও download expiry পরীক্ষা করুন। Activation সমস্যা হলে licence status, device count, last sync এবং server reason দেখুন। Installer চালু না হলে Windows architecture, AutoCAD version, antivirus quarantine, trusted path এবং installation log যাচাই করুন।

একটি product-এর file ঠিক থাকলেও customer-এর licence mapping ভুল হলে download দেখা যাবে না। তাই support team যেন শুধু “আবার download করুন” না বলে, product variant ও entitlement দুটোই পরীক্ষা করে।

## ১৭. নিরাপত্তা ও privacy

Machine binding key motherboard বা hardware fingerprint-এর মতো sensitive identifier-এর উপর নির্ভর করতে পারে, কিন্তু raw identifier database বা support email-এ পাঠানো উচিত নয়। Hash বা masked value ব্যবহার করুন। Hardware বদলালে নতুন key তৈরি হতে পারে; support-assisted recovery ছাড়া পুরোনো key invalid করা ঠিক নয়।

API response-এ password, secret, private key বা full device credential পাঠাবেন না। Diagnostic log-এ timestamp, version, endpoint status ও safe error reason রাখা যায়, কিন্তু token বা account secret নয়। Payment proof media library-তে অন্য customer-এর file যেন search করে দেখা না যায়, সেটিও আলাদা access-control বিষয়।

## ১৮. একটি নতুন product যোগ করার সম্পূর্ণ সংক্ষিপ্ত ধাপ

প্রথমে Products → New product থেকে name, slug, type এবং description লিখুন। Product publish করার আগে description-এ compatibility ও limitations যাচাই করুন। তারপর product page-এর variant section-এ SKU, variant name, device limit এবং price দিন।

এরপর installer upload section-এ name, slug, version এবং EXE দিন। Upload শেষে server checksum মিলিয়ে নিন। Active variant-এ installer attach করুন। Signing status ও test status সত্য অনুযায়ী দিন। সবশেষে Download on করুন।

একটি test customer account দিয়ে purchase-to-download flow পরীক্ষা করুন। Fulfilled order না হওয়া পর্যন্ত customer Downloads page-এ file দেখা যাবে না। Test সফল হলে product page-এর public content, cart, payment, entitlement এবং download—সবগুলো একসঙ্গে যাচাই করে তারপর প্রচার করুন।

## ১৯. কেন product-local workflow ভবিষ্যতে সুবিধাজনক

Product-local variant ও installer রাখলে একটি নতুন software যোগ করার সময় পুরোনো NB Engineering Tools-এর licence তালিকা কপি করতে হয় না। YQArch-এর একটি variant থাকলে শুধু সেটিই দেখা যাবে। অন্য product-এ subscription, perpetual licence, training bundle বা credit pack দরকার হলে একই UI-তে নতুন variant যোগ করা যাবে।

এতে accidental cross-product entitlement কমে। একটি YQArch buyer ভুল করে NB Engineering Tools installer পাবেন না, এবং NB customer-এর release mapping YQArch-এর file-এ গিয়ে মিশবে না। Support team product ID, variant SKU ও release slug দিয়ে দ্রুত অনুসন্ধান করতে পারবে।

এই structure business growth-এর জন্যও উপযোগী। ভবিষ্যতে AutoCAD 2028, Windows-only edition, office edition বা maintenance renewal আলাদা variant হিসেবে যোগ করা যাবে। প্রতিটি variant-এর price history ও entitlement history আলাদা থাকবে, কিন্তু customer-facing product page একই থাকতে পারে।

## ২০. প্রকাশের আগে final checklist

প্রকাশের আগে নিচের তালিকাটি একবার পড়ুন:

1. Product name, slug ও description ঠিক আছে।
2. অন্তত একটি active variant আছে।
3. Variant-এর SKU unique এবং device limit সঠিক।
4. Sale price পূর্ণ সংখ্যা এবং regular price sale price-এর চেয়ে বেশি।
5. Installer file-এর extension সঠিক।
6. Server checksum local checksum-এর সঙ্গে মিলে।
7. Installer active variant-এ attach করা হয়েছে।
8. Code signing ও test status সত্যভাবে লেখা।
9. Download on করার আগে file সত্যিই server-এ আছে।
10. Customer account-এ fulfilled order ছাড়া download না দেখানো স্বাভাবিক।
11. Public page-এ raw EXE link নেই।
12. Installation guide-এ AutoCAD বন্ধ, checksum এবং activation ধাপ আছে।
13. Password, OTP, secret বা private key কোনো content-এ নেই।
14. Rollback-এর জন্য আগের release ও checksum সংরক্ষিত আছে।

## উপসংহার

একটি professional AutoCAD product page শুধু marketing text নয়; এটি product catalogue, licence policy, payment entitlement এবং secure file delivery-এর সম্মিলিত অংশ। তাই প্রতিটি product-এর জন্য আলাদা variant, price এবং installer পরিচালনা করা সবচেয়ে পরিষ্কার পদ্ধতি। YQArch-এর ক্ষেত্রে Single machine licence দিয়ে শুরু করলে customer journey সহজ থাকে, আর ভবিষ্যতে প্রয়োজন হলে নতুন variant যোগ করা যায়।

Admin panel-এ product-local setup থাকলে release page-এর আলাদা list ঘেঁটে ভুল mapping করার ঝুঁকি কমে। তবু private storage, checksum, payment fulfilment, device binding এবং audit log—এই ভিত্তিগুলো অপরিবর্তিত থাকতে হবে। Customer-এর জন্য download সহজ হবে, কিন্তু entitlement ও নিরাপত্তা দুর্বল হবে না।

শেষ কথা হলো, software release মানে শুধু নতুন EXE নয়। এটি একটি যাচাই করা version, একটি সৎ price, একটি নির্দিষ্ট licence rule, একটি নিরাপদ download path এবং support team-এর জন্য পরিষ্কার evidence। এই পাঁচটি ঠিক থাকলে নতুন product যোগ করা, version update করা এবং customer support দেওয়া—সবকিছু ধারাবাহিক ও নিয়ন্ত্রিতভাবে করা যায়।

## ২১. নিয়মিত রক্ষণাবেক্ষণ

প্রতি মাসে একবার product page, active variant, বর্তমান price, installer checksum এবং download entitlement মিলিয়ে দেখুন। পুরোনো release-এর download status, failed payment, expired entitlement এবং support ticket আলাদা তালিকায় রাখুন। কোনো release দীর্ঘদিন ব্যবহার না হলে সরাসরি delete না করে Download off করে archive করুন। Backup, audit log এবং release notes সংরক্ষিত থাকলে ভবিষ্যতে customer-এর পুরোনো order বা activation প্রশ্নের উত্তর দেওয়া সহজ হয়। নতুন staff যোগ হলে তাদের product manage, price manage এবং download publish permission আলাদা করে দিন। এভাবে ছোট একটি product catalogue বড় হলেও নিয়ন্ত্রণযোগ্য থাকবে। নিয়মিত review-ই দীর্ঘমেয়াদি নির্ভরযোগ্যতার ভিত্তি।
