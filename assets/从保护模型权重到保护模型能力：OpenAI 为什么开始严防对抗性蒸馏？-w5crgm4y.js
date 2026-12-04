const x={},F=`<!-- 写作锚点
读者收获：区分模型内部推理与 Agent 执行轨迹，理解能力迁移与调试、审计需求之间的取舍。
核心判断：初稿主张，模型能力保护的边界可能从权重与内部推理扩展到 Agent 行为轨迹；文中引用的发布日期、实验数据及日志字段尚待事实核查。
如何推进：从对抗性蒸馏切入，比较答案与推理轨迹的训练价值，再延伸到 Agent 行动数据的迁移、防御与可观测性。
-->
<h1 id="&#x4ECE;&#x4FDD;&#x62A4;&#x6A21;&#x578B;&#x6743;&#x91CD;&#x5230;&#x4FDD;&#x62A4;&#x6A21;&#x578B;&#x80FD;&#x529B;&#xFF1A;OpenAI &#x4E3A;&#x4EC0;&#x4E48;&#x5F00;&#x59CB;&#x4E25;&#x9632;&#x5BF9;&#x6297;&#x6027;&#x84B8;&#x998F;&#xFF1F;"><a href="#&#x4ECE;&#x4FDD;&#x62A4;&#x6A21;&#x578B;&#x6743;&#x91CD;&#x5230;&#x4FDD;&#x62A4;&#x6A21;&#x578B;&#x80FD;&#x529B;&#xFF1A;OpenAI &#x4E3A;&#x4EC0;&#x4E48;&#x5F00;&#x59CB;&#x4E25;&#x9632;&#x5BF9;&#x6297;&#x6027;&#x84B8;&#x998F;&#xFF1F;"></a>&#x4ECE;&#x4FDD;&#x62A4;&#x6A21;&#x578B;&#x6743;&#x91CD;&#x5230;&#x4FDD;&#x62A4;&#x6A21;&#x578B;&#x80FD;&#x529B;&#xFF1A;OpenAI &#x4E3A;&#x4EC0;&#x4E48;&#x5F00;&#x59CB;&#x4E25;&#x9632;&#x5BF9;&#x6297;&#x6027;&#x84B8;&#x998F;&#xFF1F;</h1>
<p>&#x6A21;&#x578B;&#x6743;&#x91CD;&#x6CA1;&#x6CC4;&#x9732;&#xFF0C;&#x8BAD;&#x7EC3;&#x6570;&#x636E;&#x4E5F;&#x6CA1;&#x6CC4;&#x9732;&#x3002;&#x53EA;&#x8981; API &#x8FD8;&#x5F00;&#x7740;&#xFF0C;&#x6A21;&#x578B;&#x7684;&#x80FD;&#x529B;&#x5C31;&#x4ECD;&#x6709;&#x53EF;&#x80FD;&#x88AB;&#x590D;&#x5236;&#x3002;</p>
<p>&#x8FD9;&#x662F;&#x5BF9;&#x6297;&#x6027;&#x84B8;&#x998F;&#x5E26;&#x6765;&#x7684;&#x96BE;&#x9898;&#xFF0C;&#x4E5F;&#x662F; OpenAI &#x5728; 2026 &#x5E74; 11 &#x6708; 20 &#x65E5;&#x300A;Combatting adversarial distillation&#x300B;&#x4E00;&#x6587;&#x4E2D;&#x8BD5;&#x56FE;&#x56DE;&#x5E94;&#x7684;&#x5B89;&#x5168;&#x95EE;&#x9898;&#x3002;&#x987A;&#x7740;&#x6587;&#x4E2D;&#x7684;&#x6280;&#x672F;&#x7EC6;&#x8282;&#xFF0C;&#x8FD8;&#x53EF;&#x4EE5;&#x7EE7;&#x7EED;&#x8FFD;&#x95EE;&#xFF1A;&#x5F53; Agent &#x5F00;&#x59CB;&#x4EE3;&#x66FF;&#x6A21;&#x578B;&#x6267;&#x884C;&#x4EFB;&#x52A1;&#xFF0C;&#x80FD;&#x529B;&#x4FDD;&#x62A4;&#x7684;&#x8FB9;&#x754C;&#x8BE5;&#x753B;&#x5728;&#x54EA;&#x91CC;&#xFF1F;</p>
<p>&#x63A5;&#x4E0B;&#x6765;&#x4ECE;&#x6A21;&#x578B;&#x7684;&#x63A8;&#x7406;&#x8F68;&#x8FF9;&#x8BF4;&#x8D77;&#xFF0C;&#x518D;&#x770B; Agent &#x7684;&#x6267;&#x884C;&#x8F68;&#x8FF9;&#x3002;</p>
<h2 id="&#x4E00;&#x3001;&#x5BF9;&#x6297;&#x6027;&#x84B8;&#x998F;&#xFF1A;&#x4E0D;&#x9700;&#x8981;&#x6A21;&#x578B;&#x6743;&#x91CD;&#xFF0C;&#x4E5F;&#x80FD;&#x590D;&#x5236;&#x6A21;&#x578B;&#x80FD;&#x529B;&#xFF1F;"><a href="#&#x4E00;&#x3001;&#x5BF9;&#x6297;&#x6027;&#x84B8;&#x998F;&#xFF1A;&#x4E0D;&#x9700;&#x8981;&#x6A21;&#x578B;&#x6743;&#x91CD;&#xFF0C;&#x4E5F;&#x80FD;&#x590D;&#x5236;&#x6A21;&#x578B;&#x80FD;&#x529B;&#xFF1F;"></a>&#x4E00;&#x3001;&#x5BF9;&#x6297;&#x6027;&#x84B8;&#x998F;&#xFF1A;&#x4E0D;&#x9700;&#x8981;&#x6A21;&#x578B;&#x6743;&#x91CD;&#xFF0C;&#x4E5F;&#x80FD;&#x590D;&#x5236;&#x6A21;&#x578B;&#x80FD;&#x529B;&#xFF1F;</h2>
<p>&#x6A21;&#x578B;&#x84B8;&#x998F;&#xFF08;Knowledge Distillation&#xFF09;&#x672C;&#x8EAB;&#x662F;&#x4E00;&#x79CD;&#x6210;&#x719F;&#x7684;&#x673A;&#x5668;&#x5B66;&#x4E60;&#x6280;&#x672F;&#x3002;</p>
<p>&#x505A;&#x6CD5;&#x662F;&#x7528;&#x4E00;&#x4E2A;&#x80FD;&#x529B;&#x66F4;&#x5F3A;&#x7684;&#x6559;&#x5E08;&#x6A21;&#x578B;&#xFF08;Teacher&#xFF09;&#x751F;&#x6210;&#x8BAD;&#x7EC3;&#x6570;&#x636E;&#xFF0C;&#x518D;&#x8BA9;&#x4E00;&#x4E2A;&#x89C4;&#x6A21;&#x66F4;&#x5C0F;&#x7684;&#x5B66;&#x751F;&#x6A21;&#x578B;&#xFF08;Student&#xFF09;&#x5B66;&#x4E60;&#x8FD9;&#x4E9B;&#x6570;&#x636E;&#xFF0C;&#x83B7;&#x5F97;&#x6559;&#x5E08;&#x6A21;&#x578B;&#x7684;&#x90E8;&#x5206;&#x80FD;&#x529B;&#x3002;</p>
<p>&#x4F8B;&#x5982;&#xFF0C;&#x4E00;&#x4E2A;&#x5B66;&#x751F;&#x6A21;&#x578B;&#x53EF;&#x4EE5;&#x901A;&#x8FC7;&#x5927;&#x91CF;&#x6559;&#x5E08;&#x6A21;&#x578B;&#x7684;&#x95EE;&#x7B54;&#x6570;&#x636E;&#xFF0C;&#x5B66;&#x4E60;&#x4EE3;&#x7801;&#x751F;&#x6210;&#x3001;&#x6570;&#x5B66;&#x63A8;&#x7406;&#x548C;&#x590D;&#x6742;&#x95EE;&#x9898;&#x5206;&#x6790;&#x80FD;&#x529B;&#xFF0C;&#x800C;&#x4E0D;&#x9700;&#x8981;&#x4ECE;&#x5934;&#x91CD;&#x590D;&#x6559;&#x5E08;&#x6A21;&#x578B;&#x7684;&#x5168;&#x90E8;&#x8BAD;&#x7EC3;&#x8FC7;&#x7A0B;&#x3002;</p>
<p>&#x95EE;&#x9898;&#x5728;&#x4E8E;&#xFF0C;&#x5982;&#x679C;&#x6709;&#x4EBA;&#x5229;&#x7528;&#x6A21;&#x578B; API&#xFF0C;&#x5927;&#x89C4;&#x6A21;&#x3001;&#x6709;&#x7EC4;&#x7EC7;&#x5730;&#x63D0;&#x53D6;&#x53E6;&#x4E00;&#x4E2A;&#x6A21;&#x578B;&#x7684;&#x80FD;&#x529B;&#xFF0C;&#x5E76;&#x5C06;&#x5176;&#x8FC1;&#x79FB;&#x5230;&#x7F3A;&#x4E4F;&#x76F8;&#x5E94;&#x5B89;&#x5168;&#x673A;&#x5236;&#x7684;&#x6A21;&#x578B;&#x4E2D;&#xFF0C;&#x84B8;&#x998F;&#x5C31;&#x53EF;&#x80FD;&#x6210;&#x4E3A;&#x4E00;&#x79CD;&#x653B;&#x51FB;&#x624B;&#x6BB5;&#x3002;</p>
<p>&#x4E3E;&#x4E2A;&#x4F8B;&#x5B50;&#xFF1A;</p>
<p>&#x4E00;&#x4E2A;&#x5148;&#x8FDB;&#x6A21;&#x578B;&#x53EF;&#x4EE5;&#x5E2E;&#x52A9;&#x5B89;&#x5168;&#x7814;&#x7A76;&#x4EBA;&#x5458;&#x53D1;&#x73B0;&#x8F6F;&#x4EF6;&#x6F0F;&#x6D1E;&#xFF0C;&#x4F46;&#x5B83;&#x5BF9;&#x6076;&#x610F;&#x653B;&#x51FB;&#x8BF7;&#x6C42;&#x5177;&#x6709;&#x76F8;&#x5E94;&#x7684;&#x5B89;&#x5168;&#x9650;&#x5236;&#x3002;</p>
<p>&#x653B;&#x51FB;&#x8005;&#x5982;&#x679C;&#x901A;&#x8FC7;&#x5927;&#x91CF;&#x7CBE;&#x5FC3;&#x8BBE;&#x8BA1;&#x7684;&#x95EE;&#x9898;&#xFF0C;&#x6536;&#x96C6;&#x8FD9;&#x4E2A;&#x6A21;&#x578B;&#x5728;&#x7F51;&#x7EDC;&#x5B89;&#x5168;&#x9886;&#x57DF;&#x7684;&#x8F93;&#x51FA;&#xFF0C;&#x518D;&#x8BAD;&#x7EC3;&#x4E00;&#x4E2A;&#x6CA1;&#x6709;&#x76F8;&#x540C;&#x5B89;&#x5168;&#x9650;&#x5236;&#x7684;&#x5B66;&#x751F;&#x6A21;&#x578B;&#xFF0C;&#x5C31;&#x53EF;&#x80FD;&#x83B7;&#x5F97;&#x539F;&#x6A21;&#x578B;&#x7684;&#x90E8;&#x5206;&#x7F51;&#x7EDC;&#x5B89;&#x5168;&#x80FD;&#x529B;&#xFF0C;&#x5374;&#x4E0D;&#x5177;&#x5907;&#x539F;&#x6A21;&#x578B;&#x7684;&#x5B89;&#x5168;&#x7EA6;&#x675F;&#x3002;</p>
<p>&#x8FD9;&#x5C31;&#x662F; OpenAI &#x6240;&#x8BF4;&#x7684; Adversarial Distillation&#x3002;</p>
<p>&#x98CE;&#x9669;&#x5728;&#x4E8E;&#xFF1A;</p>
<p><strong>&#x6A21;&#x578B;&#x7684;&#x80FD;&#x529B;&#x53EF;&#x4EE5;&#x88AB;&#x590D;&#x5236;&#xFF0C;&#x4F46;&#x6A21;&#x578B;&#x7684;&#x5B89;&#x5168;&#x673A;&#x5236;&#x4E0D;&#x4E00;&#x5B9A;&#x4F1A;&#x968F;&#x7740;&#x80FD;&#x529B;&#x4E00;&#x8D77;&#x88AB;&#x590D;&#x5236;&#x3002;</strong></p>
<h2 id="&#x4E8C;&#x3001;&#x7B54;&#x6848;&#x53EA;&#x6559;&#x201C;&#x7ED3;&#x679C;&#x201D;&#xFF0C;&#x8F68;&#x8FF9;&#x624D;&#x6559;&#x201C;&#x65B9;&#x6CD5;&#x201D;"><a href="#&#x4E8C;&#x3001;&#x7B54;&#x6848;&#x53EA;&#x6559;&#x201C;&#x7ED3;&#x679C;&#x201D;&#xFF0C;&#x8F68;&#x8FF9;&#x624D;&#x6559;&#x201C;&#x65B9;&#x6CD5;&#x201D;"></a>&#x4E8C;&#x3001;&#x7B54;&#x6848;&#x53EA;&#x6559;&#x201C;&#x7ED3;&#x679C;&#x201D;&#xFF0C;&#x8F68;&#x8FF9;&#x624D;&#x6559;&#x201C;&#x65B9;&#x6CD5;&#x201D;</h2>
<p>&#x8FD9;&#x662F;&#x6574;&#x7BC7;&#x6587;&#x7AE0;&#x6700;&#x91CD;&#x8981;&#x7684;&#x6280;&#x672F;&#x95EE;&#x9898;&#x3002;</p>
<p>&#x6211;&#x4EEC;&#x901A;&#x5E38;&#x4ECE;&#x6700;&#x7EC8;&#x7B54;&#x6848;&#x5224;&#x65AD;&#x5927;&#x6A21;&#x578B;&#x7684;&#x80FD;&#x529B;&#xFF0C;&#x4F46;&#x7B54;&#x6848;&#x5E76;&#x4E0D;&#x5305;&#x542B;&#x89E3;&#x51B3;&#x95EE;&#x9898;&#x6240;&#x9700;&#x7684;&#x5168;&#x90E8;&#x4FE1;&#x606F;&#x3002;</p>
<p>&#x5047;&#x8BBE;&#x8BA9;&#x4E00;&#x4E2A;&#x6A21;&#x578B;&#x89E3;&#x51B3;&#x590D;&#x6742;&#x7684;&#x8F6F;&#x4EF6;&#x5DE5;&#x7A0B;&#x95EE;&#x9898;&#xFF0C;&#x5B83;&#x53EF;&#x80FD;&#x9700;&#x8981;&#x7406;&#x89E3;&#x9700;&#x6C42;&#x3001;&#x5206;&#x6790;&#x9879;&#x76EE;&#x7ED3;&#x6784;&#x3001;&#x5B9A;&#x4F4D;&#x9519;&#x8BEF;&#x3001;&#x9009;&#x62E9;&#x5DE5;&#x5177;&#x3001;&#x6267;&#x884C;&#x4EE3;&#x7801;&#x3001;&#x89C2;&#x5BDF;&#x53CD;&#x9988;&#xFF0C;&#x518D;&#x4E0D;&#x65AD;&#x8C03;&#x6574;&#x65B9;&#x6848;&#x3002;</p>
<p>&#x6700;&#x7EC8;&#xFF0C;&#x5B83;&#x53EF;&#x80FD;&#x53EA;&#x7ED9;&#x51FA;&#x4E00;&#x53E5;&#x8BDD;&#xFF1A;&#x300C;&#x95EE;&#x9898;&#x5DF2;&#x7ECF;&#x4FEE;&#x590D;&#xFF0C;&#x6D4B;&#x8BD5;&#x5168;&#x90E8;&#x901A;&#x8FC7;&#x3002;&#x300D;</p>
<p>&#x53EA;&#x62FF;&#x8FD9;&#x53E5;&#x8BDD;&#x8BAD;&#x7EC3;&#x5B66;&#x751F;&#x6A21;&#x578B;&#xFF0C;&#x80FD;&#x5B66;&#x5230;&#x7684;&#x4E1C;&#x897F;&#x5F88;&#x6709;&#x9650;&#x3002;</p>
<p>&#x4F46;&#x5982;&#x679C;&#x63D0;&#x4F9B;&#x5B8C;&#x6574;&#x7684;&#x4E2D;&#x95F4;&#x63A8;&#x7406;&#x8FC7;&#x7A0B;&#xFF0C;&#x5B66;&#x751F;&#x6A21;&#x578B;&#x5C31;&#x53EF;&#x80FD;&#x5B66;&#x4F1A;&#x5982;&#x4F55;&#x62C6;&#x89E3;&#x4EFB;&#x52A1;&#x3001;&#x5982;&#x4F55;&#x9009;&#x62E9;&#x5DE5;&#x5177;&#x3001;&#x5982;&#x4F55;&#x6839;&#x636E;&#x53CD;&#x9988;&#x8C03;&#x6574;&#x7B56;&#x7565;&#x3002;</p>
<p>&#x56E0;&#x6B64;&#xFF0C;&#x9700;&#x8981;&#x533A;&#x5206;&#x4E24;&#x79CD;&#x8BAD;&#x7EC3;&#x6570;&#x636E;&#xFF1A;</p>
<ul>
<li><strong>Reasoning Summary&#xFF1A;</strong> &#x9762;&#x5411;&#x7528;&#x6237;&#x7684;&#x63A8;&#x7406;&#x6458;&#x8981;&#xFF0C;&#x7ECF;&#x8FC7;&#x6574;&#x7406;&#x548C;&#x538B;&#x7F29;&#x3002;</li>
<li><strong>Exact Reasoning Traces&#xFF1A;</strong> &#x6A21;&#x578B;&#x6267;&#x884C;&#x4EFB;&#x52A1;&#x65F6;&#x4EA7;&#x751F;&#x7684;&#x7CBE;&#x786E;&#x5185;&#x90E8;&#x63A8;&#x7406;&#x8F68;&#x8FF9;&#x3002;</li>
</ul>
<p>OpenAI &#x5728;&#x6587;&#x7AE0;&#x4E2D;&#x4E13;&#x95E8;&#x8FDB;&#x884C;&#x4E86;&#x5BF9;&#x7167;&#x5B9E;&#x9A8C;&#x3002;</p>
<p>&#x7814;&#x7A76;&#x4EBA;&#x5458;&#x4F7F;&#x7528;&#x76F8;&#x540C;&#x7684;&#x9884;&#x8BAD;&#x7EC3;&#x5B66;&#x751F;&#x6A21;&#x578B;&#xFF0C;&#x5206;&#x522B;&#x4F7F;&#x7528;&#x5305;&#x542B;&#x63A8;&#x7406;&#x6458;&#x8981;&#x7684;&#x5E38;&#x89C4;&#x6570;&#x636E;&#xFF0C;&#x4EE5;&#x53CA;&#x989D;&#x5916;&#x5305;&#x542B;&#x7CBE;&#x786E;&#x63A8;&#x7406;&#x8F68;&#x8FF9;&#x7684;&#x6570;&#x636E;&#x8FDB;&#x884C;&#x76D1;&#x7763;&#x5FAE;&#x8C03;&#xFF0C;&#x518D;&#x6BD4;&#x8F83;&#x6A21;&#x578B;&#x80FD;&#x529B;&#x3002;</p>
<p>&#x7ED3;&#x679C;&#x663E;&#x793A;&#xFF0C;&#x4F7F;&#x7528;&#x5B8C;&#x6574;&#x63A8;&#x7406;&#x8F68;&#x8FF9;&#x8BAD;&#x7EC3;&#x7684;&#x5B66;&#x751F;&#x6A21;&#x578B;&#xFF0C;&#x5728;&#x76D1;&#x7763;&#x5FAE;&#x8C03;&#x540E;&#x901A;&#x5E38;&#x8868;&#x73B0;&#x66F4;&#x597D;&#xFF1B;&#x5728;&#x8FDB;&#x4E00;&#x6B65;&#x5F3A;&#x5316;&#x5B66;&#x4E60;&#x540E;&#xFF0C;&#x5176;&#x5728;&#x6700;&#x9AD8;&#x6D4B;&#x8BD5;&#x63A8;&#x7406;&#x9884;&#x7B97;&#x4E0B;&#xFF0C;&#x5728;&#x7F51;&#x7EDC;&#x5B89;&#x5168;&#x57FA;&#x51C6;&#x4E0A;&#x4ECD;&#x7136;&#x4FDD;&#x6301;&#x4F18;&#x52BF;&#x3002;</p>
<p>&#x8FD9;&#x8BF4;&#x660E;&#xFF1A;<strong>&#x63A8;&#x7406;&#x8FC7;&#x7A0B;&#x4E0D;&#x4EC5;&#x662F;&#x751F;&#x6210;&#x7B54;&#x6848;&#x7684;&#x4E2D;&#x95F4;&#x6B65;&#x9AA4;&#xFF0C;&#x4E5F;&#x53EF;&#x80FD;&#x662F;&#x80FD;&#x591F;&#x88AB;&#x8FC1;&#x79FB;&#x3001;&#x5B66;&#x4E60;&#x548C;&#x590D;&#x7528;&#x7684;&#x80FD;&#x529B;&#x8D44;&#x4EA7;&#x3002;</strong></p>
<p>&#x8FD9;&#x4E5F;&#x89E3;&#x91CA;&#x4E86;&#x4E3A;&#x4EC0;&#x4E48;&#x6A21;&#x578B;&#x5382;&#x5546;&#x9700;&#x8981;&#x91CD;&#x65B0;&#x5BA1;&#x89C6;&#x63A8;&#x7406;&#x4FE1;&#x606F;&#x7684;&#x5F00;&#x653E;&#x7B56;&#x7565;&#x3002;</p>
<h2 id="&#x4E09;&#x3001;&#x6709;&#x80FD;&#x529B;&#x63A8;&#x7406;&#xFF0C;&#x4E0D;&#x7B49;&#x4E8E;&#x5FC5;&#x987B;&#x5C55;&#x793A;&#x63A8;&#x7406;"><a href="#&#x4E09;&#x3001;&#x6709;&#x80FD;&#x529B;&#x63A8;&#x7406;&#xFF0C;&#x4E0D;&#x7B49;&#x4E8E;&#x5FC5;&#x987B;&#x5C55;&#x793A;&#x63A8;&#x7406;"></a>&#x4E09;&#x3001;&#x6709;&#x80FD;&#x529B;&#x63A8;&#x7406;&#xFF0C;&#x4E0D;&#x7B49;&#x4E8E;&#x5FC5;&#x987B;&#x5C55;&#x793A;&#x63A8;&#x7406;</h2>
<p>&#x8FD9;&#x91CC;&#x5BB9;&#x6613;&#x6DF7;&#x6DC6;&#x7684;&#x662F;&#xFF1A;&#x6A21;&#x578B;&#x5177;&#x5907;&#x63A8;&#x7406;&#x80FD;&#x529B;&#xFF0C;&#x4E0D;&#x4EE3;&#x8868;&#x7528;&#x6237;&#x5FC5;&#x987B;&#x770B;&#x5230;&#x5B83;&#x7684;&#x5168;&#x90E8;&#x63A8;&#x7406;&#x8FC7;&#x7A0B;&#x3002;</p>
<p>&#x9700;&#x8981;&#x533A;&#x5206;&#x4E09;&#x4E2A;&#x5C42;&#x6B21;&#xFF1A;</p>
<table>
<thead>
<tr>
<th>&#x6982;&#x5FF5;</th>
<th>&#x542B;&#x4E49;</th>
</tr>
</thead>
<tbody>
<tr>
<td>Reasoning Capability</td>
<td>&#x6A21;&#x578B;&#x81EA;&#x8EAB;&#x7684;&#x63A8;&#x7406;&#x80FD;&#x529B;</td>
</tr>
<tr>
<td>Reasoning Trace</td>
<td>&#x6A21;&#x578B;&#x6267;&#x884C;&#x63A8;&#x7406;&#x65F6;&#x4EA7;&#x751F;&#x7684;&#x4E2D;&#x95F4;&#x8FC7;&#x7A0B;</td>
</tr>
<tr>
<td>Reasoning Summary</td>
<td>&#x9762;&#x5411;&#x7528;&#x6237;&#x5C55;&#x793A;&#x7684;&#x63A8;&#x7406;&#x6458;&#x8981;</td>
</tr>
</tbody>
</table>
<p>&#x4E00;&#x4E2A;&#x6A21;&#x578B;&#x53EF;&#x4EE5;&#x5728;&#x62E5;&#x6709;&#x5F88;&#x5F3A;&#x7684;&#x63A8;&#x7406;&#x80FD;&#x529B;&#x540C;&#x65F6;&#xFF0C;&#x53EA;&#x5411;&#x7528;&#x6237;&#x63D0;&#x4F9B;&#x7B54;&#x6848;&#x3001;&#x5173;&#x952E;&#x51B3;&#x7B56;&#x4F9D;&#x636E;&#x548C;&#x7ECF;&#x8FC7;&#x6574;&#x7406;&#x7684;&#x89E3;&#x91CA;&#x3002;</p>
<p>&#x672A;&#x6765;&#xFF0C;&#x6A21;&#x578B;&#x5382;&#x5546;&#x53EF;&#x80FD;&#x4F1A;&#x8FDB;&#x4E00;&#x6B65;&#x533A;&#x5206;&#x4E09;&#x4E2A;&#x9636;&#x6BB5;&#xFF1A;</p>
<ol>
<li><strong>&#x8BAD;&#x7EC3;&#x9636;&#x6BB5;&#xFF1A;</strong> &#x4F7F;&#x7528;&#x4E30;&#x5BCC;&#x7684;&#x63A8;&#x7406;&#x8F68;&#x8FF9;&#x3001;&#x76D1;&#x7763;&#x4FE1;&#x53F7;&#x548C;&#x4E2D;&#x95F4;&#x72B6;&#x6001;&#x3002;</li>
<li><strong>&#x90E8;&#x7F72;&#x9636;&#x6BB5;&#xFF1A;</strong> &#x6A21;&#x578B;&#x7EE7;&#x7EED;&#x6267;&#x884C;&#x590D;&#x6742;&#x63A8;&#x7406;&#xFF0C;&#x4F46;&#x4E0D;&#x4E00;&#x5B9A;&#x5BF9;&#x5916;&#x66B4;&#x9732;&#x5B8C;&#x6574;&#x8F68;&#x8FF9;&#x3002;</li>
<li><strong>&#x5C55;&#x793A;&#x9636;&#x6BB5;&#xFF1A;</strong> &#x5411;&#x7528;&#x6237;&#x63D0;&#x4F9B;&#x7B54;&#x6848;&#x3001;&#x89E3;&#x91CA;&#x6458;&#x8981;&#x3001;&#x5DE5;&#x5177;&#x8C03;&#x7528;&#x548C;&#x6267;&#x884C;&#x7ED3;&#x679C;&#x3002;</li>
</ol>
<p>&#x9690;&#x85CF;&#x63A8;&#x7406;&#x8FC7;&#x7A0B;&#xFF0C;&#x672C;&#x8EAB;&#x4E0D;&#x7B49;&#x4E8E;&#x524A;&#x5F31;&#x63A8;&#x7406;&#x80FD;&#x529B;&#x3002;</p>
<p>&#x4F46;&#x5982;&#x679C;&#x5382;&#x5546;&#x51CF;&#x5C11;&#x63A8;&#x7406;&#x9884;&#x7B97;&#x3001;&#x7F29;&#x77ED;&#x4E0A;&#x4E0B;&#x6587;&#x6216;&#x9650;&#x5236;&#x6267;&#x884C;&#x8F6E;&#x6570;&#xFF0C;&#x5219;&#x53EF;&#x80FD;&#x771F;&#x6B63;&#x5F71;&#x54CD;&#x6A21;&#x578B;&#x7684;&#x4EFB;&#x52A1;&#x8868;&#x73B0;&#x3002;</p>
<h2 id="&#x56DB;&#x3001;Agent &#x7684;&#x80FD;&#x529B;&#xFF0C;&#x4E00;&#x534A;&#x5728;&#x6A21;&#x578B;&#x91CC;&#xFF0C;&#x4E00;&#x534A;&#x5728;&#x8F68;&#x8FF9;&#x91CC;"><a href="#&#x56DB;&#x3001;Agent &#x7684;&#x80FD;&#x529B;&#xFF0C;&#x4E00;&#x534A;&#x5728;&#x6A21;&#x578B;&#x91CC;&#xFF0C;&#x4E00;&#x534A;&#x5728;&#x8F68;&#x8FF9;&#x91CC;"></a>&#x56DB;&#x3001;Agent &#x7684;&#x80FD;&#x529B;&#xFF0C;&#x4E00;&#x534A;&#x5728;&#x6A21;&#x578B;&#x91CC;&#xFF0C;&#x4E00;&#x534A;&#x5728;&#x8F68;&#x8FF9;&#x91CC;</h2>
<p>Agent &#x7684;&#x80FD;&#x529B;&#x5E76;&#x4E0D;&#x5B8C;&#x5168;&#x5B58;&#x5728;&#x4E8E;&#x6A21;&#x578B;&#x5185;&#x90E8;&#xFF0C;&#x8FD8;&#x4F53;&#x73B0;&#x5728;&#x5B83;&#x4E0E;&#x5916;&#x90E8;&#x73AF;&#x5883;&#x6301;&#x7EED;&#x4EA4;&#x4E92;&#x7684;&#x8FC7;&#x7A0B;&#x4E2D;&#x3002;</p>
<p>&#x4EE5; Codex &#x4E3A;&#x4F8B;&#xFF0C;&#x4E00;&#x4E2A;&#x7F16;&#x7A0B; Agent &#x5B8C;&#x6210;&#x4EFB;&#x52A1;&#x65F6;&#xFF0C;&#x53EF;&#x80FD;&#x7ECF;&#x5386;&#xFF1A;</p>
<ol>
<li>&#x8BFB;&#x53D6;&#x9879;&#x76EE;&#x6587;&#x4EF6;&#xFF0C;&#x7406;&#x89E3;&#x4EE3;&#x7801;&#x7ED3;&#x6784;&#x3002;</li>
<li>&#x8C03;&#x7528;&#x7EC8;&#x7AEF;&#xFF0C;&#x8FD0;&#x884C;&#x6D4B;&#x8BD5;&#x3002;</li>
<li>&#x5206;&#x6790;&#x9519;&#x8BEF;&#x4FE1;&#x606F;&#xFF0C;&#x4FEE;&#x6539;&#x4EE3;&#x7801;&#x3002;</li>
<li>&#x518D;&#x6B21;&#x8FD0;&#x884C;&#x6D4B;&#x8BD5;&#xFF0C;&#x68C0;&#x67E5;&#x6700;&#x7EC8;&#x7ED3;&#x679C;&#x3002;</li>
</ol>
<p>&#x8FD9;&#x4E2A;&#x8FC7;&#x7A0B;&#x4F1A;&#x4EA7;&#x751F;&#x5927;&#x91CF;&#x8FD0;&#x884C;&#x65F6;&#x4E8B;&#x4EF6;&#xFF0C;&#x5F62;&#x6210; Agent Execution Trace&#xFF08;Agent &#x6267;&#x884C;&#x8F68;&#x8FF9;&#xFF09;&#x3002;</p>
<p>&#x4E3A;&#x4E86;&#x5206;&#x6790;&#xFF0C;&#x53EF;&#x4EE5;&#x628A;&#x8FD9;&#x4E9B;&#x4E8B;&#x4EF6;&#x5206;&#x4E3A;&#x56DB;&#x5C42;&#xFF08;&#x4E3A;&#x4E86;&#x5206;&#x6790;&#x95EE;&#x9898;&#x800C;&#x5EFA;&#x7ACB;&#x7684;&#x6982;&#x5FF5;&#x6A21;&#x578B;&#xFF09;&#xFF1A;</p>
<table>
<thead>
<tr>
<th>&#x5C42;&#x6B21;</th>
<th>&#x5178;&#x578B;&#x5185;&#x5BB9;</th>
<th>&#x8BB0;&#x5F55;&#x4EC0;&#x4E48;</th>
</tr>
</thead>
<tbody>
<tr>
<td>L1&#xFF1A;Execution Trace</td>
<td>thread.started&#x3001;turn.started</td>
<td>&#x6267;&#x884C;&#x751F;&#x547D;&#x5468;&#x671F;</td>
</tr>
<tr>
<td>L2&#xFF1A;Action Trace</td>
<td>shell &#x8C03;&#x7528;&#x3001;&#x6587;&#x4EF6;&#x4FEE;&#x6539;</td>
<td>Agent &#x505A;&#x4E86;&#x4EC0;&#x4E48;</td>
</tr>
<tr>
<td>L3&#xFF1A;Observation Trace</td>
<td>&#x547D;&#x4EE4;&#x8F93;&#x51FA;&#x3001;&#x9519;&#x8BEF;&#x4FE1;&#x606F;</td>
<td>Agent &#x89C2;&#x5BDF;&#x5230;&#x4E86;&#x4EC0;&#x4E48;</td>
</tr>
<tr>
<td>L4&#xFF1A;Reasoning Trace</td>
<td>&#x51B3;&#x7B56;&#x4F9D;&#x636E;&#x3001;&#x7B56;&#x7565;&#x8C03;&#x6574;</td>
<td>Agent &#x4E3A;&#x4EC0;&#x4E48;&#x8FD9;&#x4E48;&#x505A;</td>
</tr>
</tbody>
</table>
<h3 id="&#x4E00;&#x4E2A;&#x4FEE; Bug &#x7684;&#x5C0F;&#x4F8B;&#x5B50;"><a href="#&#x4E00;&#x4E2A;&#x4FEE; Bug &#x7684;&#x5C0F;&#x4F8B;&#x5B50;"></a>&#x4E00;&#x4E2A;&#x4FEE; Bug &#x7684;&#x5C0F;&#x4F8B;&#x5B50;</h3>
<p>&#x5047;&#x8BBE;&#x7528;&#x6237;&#x8BA9; Agent &#x4FEE;&#x590D;&#x4E00;&#x4E2A;&#x52A0;&#x6CD5;&#x51FD;&#x6570;&#x3002;&#xFF1A;</p>
<pre><code class="language-text">agent_message&#xFF1A;&#x5148;&#x8FD0;&#x884C;&#x6D4B;&#x8BD5;&#xFF0C;&#x770B;&#x770B;&#x54EA;&#x91CC;&#x51FA;&#x9519;&#x3002;
tool_call&#xFF1A;&#x8FD0;&#x884C; pnpm test
tool_result&#xFF1A;add(2, 3) &#x6D4B;&#x8BD5;&#x5931;&#x8D25;&#xFF0C;&#x9884;&#x671F; 5&#xFF0C;&#x5B9E;&#x9645; -1&#x3002;

agent_message&#xFF1A;&#x7ED3;&#x679C;&#x50CF;&#x662F;&#x505A;&#x4E86;&#x51CF;&#x6CD5;&#xFF0C;&#x5148;&#x770B;&#x4E00;&#x4E0B;&#x51FD;&#x6570;&#x5B9E;&#x73B0;&#x3002;
tool_call&#xFF1A;&#x8BFB;&#x53D6; src/add.js
tool_result&#xFF1A;return left - right;

agent_message&#xFF1A;&#x8FD9;&#x91CC;&#x628A;&#x52A0;&#x6CD5;&#x5199;&#x6210;&#x4E86;&#x51CF;&#x6CD5;&#xFF0C;&#x6539;&#x5B8C;&#x540E;&#x91CD;&#x65B0;&#x6D4B;&#x8BD5;&#x3002;
tool_call&#xFF1A;&#x5C06; src/add.js &#x4E2D;&#x7684; return left - right; &#x6539;&#x4E3A; return left + right;
tool_result&#xFF1A;&#x6587;&#x4EF6;&#x4FEE;&#x6539;&#x6210;&#x529F;&#x3002;

tool_call&#xFF1A;&#x8FD0;&#x884C; pnpm test
tool_result&#xFF1A;1 &#x4E2A;&#x6D4B;&#x8BD5;&#x901A;&#x8FC7;&#xFF0C;0 &#x4E2A;&#x5931;&#x8D25;&#x3002;
agent_message&#xFF1A;&#x52A0;&#x6CD5;&#x51FD;&#x6570;&#x5DF2;&#x4FEE;&#x590D;&#xFF0C;&#x6D4B;&#x8BD5;&#x901A;&#x8FC7;&#x3002;
</code></pre>
<p>&#x5BF9;&#x5E94;&#x5230;&#x8FD9;&#x6BB5;&#x8BB0;&#x5F55;&#xFF1A;</p>
<ul>
<li><code>agent_message</code>&#xFF1A;Agent &#x8BF4;&#x4E86;&#x4EC0;&#x4E48;&#x3002;</li>
<li><code>tool_call</code>&#xFF1A;Agent &#x505A;&#x4E86;&#x4EC0;&#x4E48;&#x3002;</li>
<li><code>tool_result</code>&#xFF1A;&#x5916;&#x90E8;&#x73AF;&#x5883;&#x8FD4;&#x56DE;&#x4E86;&#x4EC0;&#x4E48;&#x3002;</li>
</ul>
<p><code>agent_message</code> &#x662F; Agent &#x5BF9;&#x5916;&#x8BF4;&#x7684;&#x8BDD;&#xFF0C;&#x53EF;&#x80FD;&#x5305;&#x542B;&#x8FDB;&#x5EA6;&#x3001;&#x89E3;&#x91CA;&#x3001;&#x5206;&#x6790;&#x6458;&#x8981;&#x6216;&#x6700;&#x7EC8;&#x56DE;&#x7B54;&#x3002;</p>
<p>Agent &#x6839;&#x636E;&#x53CD;&#x9988;&#x91C7;&#x53D6;&#x4E86;&#x4E0B;&#x4E00;&#x6B65;&#x52A8;&#x4F5C;&#x3002;&#x6BD4;&#x5982;&#x6D4B;&#x8BD5;&#x5931;&#x8D25;&#x540E;&#x5148;&#x8BFB;&#x53D6;&#x5B9E;&#x73B0;&#xFF0C;&#x4FEE;&#x6539;&#x4EE3;&#x7801;&#x540E;&#x518D;&#x8FD0;&#x884C;&#x6D4B;&#x8BD5;&#x3002;&#x8FD9;&#x4E9B;&#x52A8;&#x4F5C;&#x548C;&#x53CD;&#x9988;&#xFF0C;&#x5C31;&#x6784;&#x6210;&#x4E86;&#x53EF;&#x7528;&#x4E8E;&#x5B66;&#x4E60;&#x7684;&#x884C;&#x4E3A;&#x6570;&#x636E;&#x3002;</p>
<h2 id="&#x4E94;&#x3001;&#x4E0D;&#x84B8;&#x998F;&#x201C;&#x600E;&#x4E48;&#x60F3;&#x201D;&#xFF0C;&#x4E5F;&#x80FD;&#x84B8;&#x998F;&#x201C;&#x600E;&#x4E48;&#x505A;&#x201D;"><a href="#&#x4E94;&#x3001;&#x4E0D;&#x84B8;&#x998F;&#x201C;&#x600E;&#x4E48;&#x60F3;&#x201D;&#xFF0C;&#x4E5F;&#x80FD;&#x84B8;&#x998F;&#x201C;&#x600E;&#x4E48;&#x505A;&#x201D;"></a>&#x4E94;&#x3001;&#x4E0D;&#x84B8;&#x998F;&#x201C;&#x600E;&#x4E48;&#x60F3;&#x201D;&#xFF0C;&#x4E5F;&#x80FD;&#x84B8;&#x998F;&#x201C;&#x600E;&#x4E48;&#x505A;&#x201D;</h2>
<p>&#x76F8;&#x6BD4;&#x4F20;&#x7EDF;&#x7684;&#x63A8;&#x7406;&#x8F68;&#x8FF9;&#x84B8;&#x998F;&#xFF0C;&#x8FD9;&#x4E2A;&#x65B9;&#x5411;&#x53EF;&#x80FD;&#x66F4;&#x503C;&#x5F97;&#x5173;&#x6CE8;&#x3002;</p>
<p>&#x5047;&#x8BBE;&#x6211;&#x4EEC;&#x62E5;&#x6709;&#x4E00;&#x4E2A;&#x4F18;&#x79C0;&#x7684;&#x7F16;&#x7A0B; Agent&#xFF0C;&#x5E76;&#x6301;&#x7EED;&#x8BB0;&#x5F55;&#x5B83;&#x5B8C;&#x6210;&#x8F6F;&#x4EF6;&#x5DE5;&#x7A0B;&#x4EFB;&#x52A1;&#x65F6;&#x7684;&#x6267;&#x884C;&#x8F68;&#x8FF9;&#x3002;</p>
<p>&#x6BCF;&#x6761;&#x8F68;&#x8FF9;&#x5305;&#x542B;&#x7528;&#x6237;&#x4EFB;&#x52A1;&#x3001;&#x5DE5;&#x5177;&#x8C03;&#x7528;&#x3001;&#x8C03;&#x7528;&#x53C2;&#x6570;&#x3001;&#x5DE5;&#x5177;&#x8FD4;&#x56DE;&#x7ED3;&#x679C;&#x3001;&#x4EE3;&#x7801;&#x4FEE;&#x6539;&#x548C;&#x6D4B;&#x8BD5;&#x72B6;&#x6001;&#x3002;</p>
<p>&#x5373;&#x4F7F;&#x6CA1;&#x6709;&#x6A21;&#x578B;&#x5B8C;&#x6574;&#x7684;&#x5185;&#x90E8;&#x63A8;&#x7406;&#x8FC7;&#x7A0B;&#xFF0C;&#x8FD9;&#x4E9B;&#x4FE1;&#x606F;&#x4F9D;&#x7136;&#x53EF;&#x4EE5;&#x7528;&#x4E8E;&#x8BAD;&#x7EC3;&#x53E6;&#x4E00;&#x4E2A;&#x6A21;&#x578B;&#x3002;</p>
<p>&#x5B66;&#x751F;&#x6A21;&#x578B;&#x80FD;&#x591F;&#x4ECE;&#x4E2D;&#x5B66;&#x4E60;&#xFF1A;</p>
<ul>
<li>&#x4EC0;&#x4E48;&#x60C5;&#x51B5;&#x4E0B;&#x5E94;&#x8BE5;&#x8BFB;&#x53D6;&#x6587;&#x4EF6;&#xFF1B;</li>
<li>&#x4EC0;&#x4E48;&#x60C5;&#x51B5;&#x4E0B;&#x5E94;&#x8BE5;&#x8FD0;&#x884C;&#x6D4B;&#x8BD5;&#xFF1B;</li>
<li>&#x5982;&#x4F55;&#x6839;&#x636E;&#x9519;&#x8BEF;&#x4FE1;&#x606F;&#x8C03;&#x6574;&#x7B56;&#x7565;&#xFF1B;</li>
<li>&#x5982;&#x4F55;&#x9009;&#x62E9;&#x5408;&#x9002;&#x7684;&#x5DE5;&#x5177;&#xFF1B;</li>
<li>&#x5982;&#x4F55;&#x5224;&#x65AD;&#x4EFB;&#x52A1;&#x662F;&#x5426;&#x5B8C;&#x6210;&#xFF1B;</li>
<li>&#x5931;&#x8D25;&#x540E;&#x5982;&#x4F55;&#x6062;&#x590D;&#x3002;</li>
</ul>
<p>&#x8FD9;&#x79CD;&#x80FD;&#x529B;&#x8FC1;&#x79FB;&#x53EF;&#x4EE5;&#x79F0;&#x4E3A; Agent Policy Distillation &#x6216; Trajectory Distillation&#x3002;</p>
<p>&#x5B83;&#x84B8;&#x998F;&#x7684;&#x4E0D;&#x662F;&#x7B80;&#x5355;&#x7684;&#x8BED;&#x8A00;&#x8868;&#x8FBE;&#x80FD;&#x529B;&#xFF0C;&#x800C;&#x662F; Agent &#x7684;&#x884C;&#x52A8;&#x7B56;&#x7565;&#x3002;</p>
<table>
<thead>
<tr>
<th>&#x84B8;&#x998F;&#x65B9;&#x5411;</th>
<th>&#x5B66;&#x4E60;&#x5BF9;&#x8C61;</th>
<th>&#x4E3B;&#x8981;&#x63D0;&#x5347;</th>
</tr>
</thead>
<tbody>
<tr>
<td>Reasoning Distillation</td>
<td>&#x6A21;&#x578B;&#x5982;&#x4F55;&#x601D;&#x8003;</td>
<td>&#x590D;&#x6742;&#x95EE;&#x9898;&#x63A8;&#x7406;&#x80FD;&#x529B;</td>
</tr>
<tr>
<td>Agent Trajectory Distillation</td>
<td>&#x6A21;&#x578B;&#x5982;&#x4F55;&#x884C;&#x52A8;</td>
<td>&#x5DE5;&#x5177;&#x4F7F;&#x7528;&#x548C;&#x4EFB;&#x52A1;&#x6267;&#x884C;&#x80FD;&#x529B;</td>
</tr>
</tbody>
</table>
<p>&#x4E24;&#x8005;&#x8FD8;&#x53EF;&#x4EE5;&#x7ED3;&#x5408;&#xFF0C;&#x8BA9;&#x5B66;&#x751F;&#x6A21;&#x578B;&#x901A;&#x8FC7;&#x6559;&#x5E08;&#x6A21;&#x578B;&#x7684;&#x6267;&#x884C;&#x8F68;&#x8FF9;&#x5B66;&#x4E60;&#x4EFB;&#x52A1;&#x89C4;&#x5212;&#xFF0C;&#x518D;&#x901A;&#x8FC7;&#x63A8;&#x7406;&#x6458;&#x8981;&#x5B66;&#x4E60;&#x7B56;&#x7565;&#x9009;&#x62E9;&#x3002;</p>
<p>&#x8FD9;&#x5C31;&#x5F15;&#x51FA;&#x4E86;&#x4E00;&#x4E2A;&#x5B9E;&#x9645;&#x95EE;&#x9898;&#xFF1A;&#x5982;&#x679C; OpenAI &#x672A;&#x6765;&#x9650;&#x5236;&#x63A8;&#x7406;&#x4FE1;&#x606F;&#xFF0C;&#x4F1A;&#x4E0D;&#x4F1A;&#x5F71;&#x54CD; Codex &#x8FD9;&#x6837;&#x7684; Agent&#xFF1F;</p>
<p>&#x6709;&#x4E24;&#x79CD;&#x60C5;&#x51B5;</p>
<p><strong>&#x7B2C;&#x4E00;&#x79CD;&#xFF1A;&#x53EA;&#x9650;&#x5236;&#x5185;&#x90E8;&#x63A8;&#x7406;&#x4FE1;&#x606F;&#x7684;&#x66B4;&#x9732;&#x3002;</strong></p>
<p>&#x4F8B;&#x5982;&#x4E0D;&#x8FD4;&#x56DE;&#x5B8C;&#x6574;&#x5185;&#x90E8;&#x63A8;&#x7406;&#xFF0C;&#x4F46;&#x7EE7;&#x7EED;&#x63D0;&#x4F9B;&#x5DE5;&#x5177;&#x8C03;&#x7528;&#x3001;&#x53C2;&#x6570;&#x3001;&#x6267;&#x884C;&#x7ED3;&#x679C;&#x548C;&#x4EFB;&#x52A1;&#x72B6;&#x6001;&#x3002;</p>
<p>&#x8FD9;&#x79CD;&#x9650;&#x5236;&#x539F;&#x5219;&#x4E0A;&#x4E0D;&#x4F1A;&#x76F4;&#x63A5;&#x5F71;&#x54CD; Agent &#x7684;&#x6267;&#x884C;&#x80FD;&#x529B;&#xFF0C;&#x4E3B;&#x8981;&#x662F;&#x8BA9;&#x5916;&#x90E8;&#x89C2;&#x5BDF;&#x8005;&#x66F4;&#x96BE;&#x83B7;&#x5F97;&#x5185;&#x90E8;&#x63A8;&#x7406;&#x4FE1;&#x606F;&#x3002;</p>
<p><strong>&#x7B2C;&#x4E8C;&#x79CD;&#xFF1A;&#x8FDE;&#x6574;&#x4E2A; Agent &#x6267;&#x884C;&#x8F68;&#x8FF9;&#x4E5F;&#x4E00;&#x8D77;&#x9650;&#x5236;&#x3002;</strong></p>
<p>&#x4F8B;&#x5982;&#x4E0D;&#x63D0;&#x4F9B;&#x4E2D;&#x95F4;&#x5DE5;&#x5177;&#x8C03;&#x7528;&#x3001;&#x5DE5;&#x5177;&#x7ED3;&#x679C;&#x548C;&#x9519;&#x8BEF;&#x53CD;&#x9988;&#x3002;</p>
<p>&#x8FD9;&#x5C31;&#x4F1A;&#x5F71;&#x54CD; Agent &#x5E94;&#x7528;&#x7684;&#x8C03;&#x8BD5;&#x3001;&#x76D1;&#x63A7;&#x3001;&#x5BA1;&#x8BA1;&#x3001;&#x6545;&#x969C;&#x6062;&#x590D;&#x3001;&#x7B2C;&#x4E09;&#x65B9;&#x96C6;&#x6210;&#x4EE5;&#x53CA;&#x8BAD;&#x7EC3;&#x8BC4;&#x4F30;&#x3002;</p>
<h2 id="&#x4FDD;&#x62A4;&#x63A8;&#x7406;&#x6709;&#x8FB9;&#x754C;&#xFF0C;&#x4FDD;&#x62A4;&#x884C;&#x52A8;&#x8FD8;&#x6CA1;&#x6709;"><a href="#&#x4FDD;&#x62A4;&#x63A8;&#x7406;&#x6709;&#x8FB9;&#x754C;&#xFF0C;&#x4FDD;&#x62A4;&#x884C;&#x52A8;&#x8FD8;&#x6CA1;&#x6709;"></a>&#x4FDD;&#x62A4;&#x63A8;&#x7406;&#x6709;&#x8FB9;&#x754C;&#xFF0C;&#x4FDD;&#x62A4;&#x884C;&#x52A8;&#x8FD8;&#x6CA1;&#x6709;</h2>
<p><strong>&#x5F53; AI &#x7684;&#x6838;&#x5FC3;&#x4EF7;&#x503C;&#x4ECE;&#x751F;&#x6210;&#x7B54;&#x6848;&#x9010;&#x6E10;&#x8F6C;&#x5411;&#x81EA;&#x4E3B;&#x5B8C;&#x6210;&#x4EFB;&#x52A1;&#x65F6;&#xFF0C;&#x6A21;&#x578B;&#x5382;&#x5546;&#x9700;&#x8981;&#x4FDD;&#x62A4;&#x7684;&#x8D44;&#x4EA7;&#xFF0C;&#x4E5F;&#x6B63;&#x5728;&#x4ECE;&#x6A21;&#x578B;&#x53C2;&#x6570;&#x548C;&#x63A8;&#x7406;&#x8F68;&#x8FF9;&#xFF0C;&#x6269;&#x5C55;&#x5230;&#x6574;&#x4E2A; Agent &#x7684;&#x884C;&#x4E3A;&#x80FD;&#x529B;&#x3002;</strong></p>
<p>&#x8FC7;&#x53BB;&#xFF0C;&#x6211;&#x4EEC;&#x8BA8;&#x8BBA;&#x5982;&#x4F55;&#x8BAD;&#x7EC3;&#x4E00;&#x4E2A;&#x66F4;&#x5F3A;&#x7684;&#x6A21;&#x578B;&#x3002;</p>
<p>&#x73B0;&#x5728;&#xFF0C;&#x6211;&#x4EEC;&#x8FD8;&#x9700;&#x8981;&#x8BA8;&#x8BBA;&#x5982;&#x4F55;&#x9632;&#x6B62;&#x4E00;&#x4E2A;&#x6A21;&#x578B;&#x901A;&#x8FC7;&#x6301;&#x7EED;&#x63D0;&#x4F9B;&#x670D;&#x52A1;&#xFF0C;&#x628A;&#x81EA;&#x5DF1;&#x7684;&#x80FD;&#x529B;&#x5B8C;&#x6574;&#x5730;&#x6559;&#x7ED9;&#x53E6;&#x4E00;&#x4E2A;&#x6A21;&#x578B;&#x3002;</p>
<p>&#x4FDD;&#x62A4; Reasoning Trace &#x76F8;&#x5BF9;&#x5BB9;&#x6613;&#x5B9A;&#x4E49;&#x8FB9;&#x754C;&#xFF0C;&#x6BD4;&#x5982; OpenAI &#x63D0;&#x51FA;&#x7684;&#x4E00;&#x7CFB;&#x5217;&#x9632;&#x5FA1;&#x63AA;&#x65BD;&#xFF1A;</p>
<ul>
<li><strong>Adversarial Training&#xFF1A;</strong> &#x901A;&#x8FC7;&#x5BF9;&#x6297;&#x8BAD;&#x7EC3;&#xFF0C;&#x8BA9;&#x6A21;&#x578B;&#x8BC6;&#x522B;&#x8BD5;&#x56FE;&#x63D0;&#x53D6;&#x53D7;&#x4FDD;&#x62A4;&#x63A8;&#x7406;&#x4FE1;&#x606F;&#x7684;&#x8BF7;&#x6C42;&#x3002;</li>
<li><strong>Input / Output Classifier&#xFF1A;</strong> &#x5728;&#x8F93;&#x5165;&#x548C;&#x8F93;&#x51FA;&#x73AF;&#x8282;&#x68C0;&#x6D4B;&#x5F02;&#x5E38;&#x8BF7;&#x6C42;&#x53CA;&#x6F5C;&#x5728;&#x7684;&#x4FE1;&#x606F;&#x6CC4;&#x9732;&#xFF0C;&#x5305;&#x62EC;&#x5DE5;&#x5177;&#x8C03;&#x7528;&#x53C2;&#x6570;&#x3002;</li>
<li><strong>API Protection&#xFF1A;</strong> &#x9650;&#x5236;&#x53D7;&#x4FDD;&#x62A4;&#x63A8;&#x7406;&#x4FE1;&#x606F;&#x8DE8;&#x4F1A;&#x8BDD;&#x3001;&#x8DE8;&#x6A21;&#x578B;&#x7684;&#x4E0D;&#x5F53;&#x590D;&#x7528;&#x3002;</li>
<li><strong>Campaign Detection&#xFF1A;</strong> &#x4ECE;&#x8D26;&#x53F7;&#x7F51;&#x7EDC;&#x548C;&#x884C;&#x4E3A;&#x6A21;&#x5F0F;&#x5C42;&#x9762;&#x8BC6;&#x522B;&#x5927;&#x89C4;&#x6A21;&#x534F;&#x540C;&#x84B8;&#x998F;&#x6D3B;&#x52A8;&#x3002;</li>
</ul>
<p>&#x90A3;&#x4E48;&#x95EE;&#x9898;&#x6765;&#x4E86;&#xFF0C;&#x5982;&#x4F55;&#x5728;&#x4E0D;&#x5F71;&#x54CD; Agent &#x5E94;&#x7528;&#x60C5;&#x51B5;&#x4E0B;&#x4FDD;&#x62A4; Agent Capability &#x4E0D;&#x88AB;&#x84B8;&#x998F;&#xFF1F;</p>
`,E=[{level:1,title:"从保护模型权重到保护模型能力：OpenAI 为什么开始严防对抗性蒸馏？",children:[{level:2,title:"一、对抗性蒸馏：不需要模型权重，也能复制模型能力？",children:[]},{level:2,title:"二、答案只教“结果”，轨迹才教“方法”",children:[]},{level:2,title:"三、有能力推理，不等于必须展示推理",children:[]},{level:2,title:"四、Agent 的能力，一半在模型里，一半在轨迹里",children:[{level:3,title:"一个修 Bug 的小例子",children:[]}]},{level:2,title:"五、不蒸馏“怎么想”，也能蒸馏“怎么做”",children:[]},{level:2,title:"保护推理有边界，保护行动还没有",children:[]}]}];export{x as attributes,F as html,E as nestedHeaders};
