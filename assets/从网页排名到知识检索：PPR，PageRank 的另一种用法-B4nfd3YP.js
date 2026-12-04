const x={},F=`<!-- 写作锚点
读者收获：能从三国文字构建的关系图看懂 PageRank 与 PPR 的分数分配，并分清第一轮结果和最终稳态。
核心判断：沿边传播规则不变时，持续改变随机跳转的目标，可以让同一张图产生围绕不同问题的排名。
如何推进：先提出刘备阵营与赤壁之战的查找问题，整理原文关系，依次演示普通 PageRank、PPR 的逐轮分配，最后换问题对照，并回到资料检索与原文核验。
-->
<h1 id="&#x4ECE;&#x7F51;&#x9875;&#x6392;&#x540D;&#x5230;&#x77E5;&#x8BC6;&#x68C0;&#x7D22;&#xFF1A;PPR&#xFF0C;PageRank &#x7684;&#x53E6;&#x4E00;&#x79CD;&#x7528;&#x6CD5;"><a href="#&#x4ECE;&#x7F51;&#x9875;&#x6392;&#x540D;&#x5230;&#x77E5;&#x8BC6;&#x68C0;&#x7D22;&#xFF1A;PPR&#xFF0C;PageRank &#x7684;&#x53E6;&#x4E00;&#x79CD;&#x7528;&#x6CD5;"></a>&#x4ECE;&#x7F51;&#x9875;&#x6392;&#x540D;&#x5230;&#x77E5;&#x8BC6;&#x68C0;&#x7D22;&#xFF1A;PPR&#xFF0C;PageRank &#x7684;&#x53E6;&#x4E00;&#x79CD;&#x7528;&#x6CD5;</h1>
<h2 id="&#x4E00;&#x3001;&#x4ECE; PageRank &#x5230; PPR"><a href="#&#x4E00;&#x3001;&#x4ECE; PageRank &#x5230; PPR"></a>&#x4E00;&#x3001;&#x4ECE; PageRank &#x5230; PPR</h2>
<p>&#x524D;&#x9762;&#x4ECB;&#x7ECD;&#x4E86; PageRank &#x53CA;&#x5176;&#x5728; AI &#x4EE3;&#x7801;&#x5730;&#x56FE;&#x4E2D;&#x7684;&#x5E94;&#x7528;&#x3002;&#x5B83;&#x5904;&#x7406;&#x7684;&#x662F;&#x7F51;&#x9875;&#x94FE;&#x63A5;&#x6784;&#x6210;&#x7684;&#x7F51;&#x7EDC;&#x4E2D;&#xFF0C;&#x7ED9;&#x7F51;&#x9875;&#x8FDB;&#x884C;&#x91CD;&#x8981;&#x6027;&#x6392;&#x540D;&#xFF1B;&#x4EE5;&#x53CA;&#x4E00;&#x5806;&#x4EE3;&#x7801;&#x4E2D;&#xFF0C;&#x627E;&#x51FA;&#x6700;&#x503C;&#x5F97;&#x6295;&#x5582;&#x7ED9; Agent &#x7684;&#x4EE3;&#x7801;&#xFF1B;</p>
<p><strong>&#x628A;&#x8FD9;&#x5957;&#x601D;&#x8DEF;&#x8FC1;&#x79FB;&#x5230;&#x77E5;&#x8BC6;&#x68C0;&#x7D22;&#xFF0C;&#x5C31;&#x9700;&#x8981;&#x56DE;&#x7B54;&#x4E00;&#x4E2A;&#x65B0;&#x95EE;&#x9898;&#xFF1A;&#x5982;&#x4F55;&#x8BA9;&#x8282;&#x70B9;&#x7684;&#x91CD;&#x8981;&#x6027;&#x4E0D;&#x518D;&#x9762;&#x5411;&#x6574;&#x4E2A;&#x7F51;&#x7EDC;&#xFF0C;&#x800C;&#x662F;&#x53D6;&#x51B3;&#x4E8E;&#x5B83;&#x4E0E;&#x5F53;&#x524D;&#x95EE;&#x9898;&#x7684;&#x5173;&#x8054;&#x7A0B;&#x5EA6;&#xFF1F;</strong></p>
<p>&#x6BD4;&#x5982;&#x77E5;&#x8BC6;&#x5E93;&#x4E2D;&#x6709;&#x5F88;&#x591A;&#x5173;&#x4E8E;&#x4E09;&#x56FD;&#x7684;&#x4EBA;&#x7269;&#x548C;&#x4E8B;&#x4EF6;&#x8D44;&#x6599;&#x3002;&#x73B0;&#x5728;&#x4F60;&#x95EE; AI&#xFF1A;&#x201C;&#x5218;&#x5907;&#x9635;&#x8425;&#x91CC;&#xFF0C;&#x54EA;&#x4E9B;&#x4EBA;&#x548C;&#x8D64;&#x58C1;&#x4E4B;&#x6218;&#x6709;&#x5173;&#xFF1F;&#x201D;</p>
<p>&#x7B54;&#x6848;&#x5206;&#x6563;&#x5728;&#x4E0D;&#x540C;&#x6BB5;&#x843D;&#x4E2D;&#xFF1A;&#x4E00;&#x4E2A;&#x6BB5;&#x843D;&#x8BB2;&#x8BF8;&#x845B;&#x4EAE;&#xFF0C;&#x4E00;&#x6BB5;&#x8BB2;&#x5173;&#x7FBD;&#xFF0C;&#x53E6;&#x4E00;&#x4E2A;&#x6BB5;&#x843D;&#x8BB2;&#x8D64;&#x58C1;&#x4E4B;&#x6218;&#x3002;&#x5355;&#x7EAF;&#x4F9D;&#x9760;&#x5173;&#x952E;&#x8BCD;&#x6216;&#x6587;&#x672C;&#x76F8;&#x4F3C;&#x5EA6;&#xFF0C;&#x5F88;&#x96BE;&#x80FD;&#x628A;&#x8FD9;&#x4E9B;&#x4FE1;&#x606F;&#x6709;&#x6548;&#x8054;&#x7CFB;&#x8D77;&#x6765;&#x3002;</p>
<p>&#x8FD9;&#x65F6;&#x5C31;&#x9700;&#x8981; PageRank &#x7684;&#x4E00;&#x4E2A;&#x53D8;&#x4F53;&#xFF1A;&#x4E2A;&#x6027;&#x5316; PageRank&#xFF08;Personalized PageRank&#xFF0C;&#x7B80;&#x79F0; PPR&#xFF09;&#x3002;</p>
<p><strong>&#x5B83;&#x4FDD;&#x7559;&#x4E86; PageRank &#x6CBF;&#x7740;&#x5173;&#x7CFB;&#x4F20;&#x64AD;&#x5206;&#x6570;&#x7684;&#x601D;&#x8DEF;&#xFF0C;&#x4F46;&#x8BA9;&#x5206;&#x6570;&#x5728;&#x968F;&#x673A;&#x8DF3;&#x8F6C;&#x65F6;&#x56DE;&#x5230;&#x4E0E;&#x5F53;&#x524D;&#x95EE;&#x9898;&#x76F8;&#x5173;&#x7684;&#x8282;&#x70B9;&#x3002;&#x8FD9;&#x6837;&#x7CFB;&#x7EDF;&#x5C31;&#x80FD;&#x4ECE;&#x95EE;&#x9898;&#x51FA;&#x53D1;&#xFF0C;&#x5728;&#x5173;&#x7CFB;&#x7F51;&#x7EDC;&#x4E2D;&#x5BFB;&#x627E;&#x53EF;&#x80FD;&#x76F8;&#x5173;&#x7684;&#x4FE1;&#x606F;&#x3002;</strong></p>
<p>HippoRAG &#x5C31;&#x7528;&#x8FD9;&#x5957;&#x601D;&#x8DEF;&#xFF0C;&#x628A;&#x77E5;&#x8BC6;&#x56FE;&#x8C31;&#x548C; PPR &#x7ED3;&#x5408;&#x8D77;&#x6765;&#xFF0C;&#x8BA9; AI &#x4E0D;&#x53EA;&#x68C0;&#x7D22;&#x76F8;&#x4F3C;&#x7684;&#x6587;&#x672C;&#xFF0C;&#x4E5F;&#x6CBF;&#x7740;&#x5B9E;&#x4F53;&#x4E4B;&#x95F4;&#x7684;&#x5173;&#x7CFB;&#x5BFB;&#x627E;&#x7B54;&#x6848;&#x3002;</p>
<p>&#x63A5;&#x4E0B;&#x6765;&#x4E3E;&#x4E2A;&#x7B80;&#x5355;&#x4F8B;&#x5B50;&#x63A8;&#x5BFC;&#x8FD9;&#x4E2A;&#x77E5;&#x8BC6;&#x7684;&#x68C0;&#x7D22;&#x8FC7;&#x7A0B;</p>
<h2 id="&#x4E8C;&#x3001;&#x5148;&#x628A;&#x6587;&#x672C;&#x53D8;&#x6210;&#x5173;&#x7CFB;&#x7F51;&#x7EDC;"><a href="#&#x4E8C;&#x3001;&#x5148;&#x628A;&#x6587;&#x672C;&#x53D8;&#x6210;&#x5173;&#x7CFB;&#x7F51;&#x7EDC;"></a>&#x4E8C;&#x3001;&#x5148;&#x628A;&#x6587;&#x672C;&#x53D8;&#x6210;&#x5173;&#x7CFB;&#x7F51;&#x7EDC;</h2>
<p>&#x8981;&#x7406;&#x89E3; PPR &#x5982;&#x4F55;&#x5E2E;&#x52A9;&#x77E5;&#x8BC6;&#x68C0;&#x7D22;&#xFF0C;&#x6211;&#x4EEC;&#x5148;&#x770B;&#x4E00;&#x4E2A;&#x7B80;&#x5316;&#x7684;&#x4E09;&#x56FD;&#x77E5;&#x8BC6;&#x5E93;&#x3002;</p>
<p>&#x5047;&#x8BBE;&#x91CC;&#x9762;&#x6709;&#x4EE5;&#x4E0B;&#x51E0;&#x4E2A;&#x6BB5;&#x843D;&#xFF1A;</p>
<ul>
<li><strong>P1</strong> &#x5218;&#x5907;&#x4E09;&#x987E;&#x8305;&#x5E90;&#xFF0C;&#x8BF7;&#x8BF8;&#x845B;&#x4EAE;&#x51FA;&#x5C71;&#x3002;</li>
<li><strong>P2</strong> &#x8BF8;&#x845B;&#x4EAE;&#x4E0E;&#x5468;&#x745C;&#x5171;&#x540C;&#x53C2;&#x4E0E;&#x8D64;&#x58C1;&#x4E4B;&#x6218;&#x3002;</li>
<li><strong>P3</strong> &#x5468;&#x745C;&#x662F;&#x5B59;&#x6743;&#x9EBE;&#x4E0B;&#x7684;&#x91CD;&#x8981;&#x5C06;&#x9886;&#x3002;</li>
<li><strong>P4</strong> &#x5173;&#x7FBD;&#x5728;&#x534E;&#x5BB9;&#x9053;&#x622A;&#x51FB;&#x66F9;&#x64CD;&#x3002;</li>
<li><strong>P5</strong> &#x5173;&#x7FBD;&#x662F;&#x5218;&#x5907;&#x9EBE;&#x4E0B;&#x7684;&#x91CD;&#x8981;&#x5C06;&#x9886;&#x3002;</li>
<li><strong>P6</strong> &#x5F20;&#x98DE;&#x662F;&#x5218;&#x5907;&#x7684;&#x7ED3;&#x4E49;&#x5144;&#x5F1F;&#x3002;</li>
</ul>
<p>&#x8981;&#x56DE;&#x7B54;&#x7684;&#x95EE;&#x9898;&#xFF1A;&#x201C;&#x5218;&#x5907;&#x9635;&#x8425;&#x91CC;&#xFF0C;&#x54EA;&#x4E9B;&#x4EBA;&#x548C;&#x8D64;&#x58C1;&#x4E4B;&#x6218;&#x6709;&#x5173;&#xFF1F;&#x201D;</p>
<p>&#x4F20;&#x7EDF;&#x529E;&#x6CD5;&#x662F;&#x76F4;&#x63A5;&#x5173;&#x952E;&#x8BCD;&#x68C0;&#x7D22;&#x53EC;&#x56DE;</p>
<ul>
<li><strong>&#x201C;&#x5218;&#x5907;&#x201D;</strong> &#x547D;&#x4E2D; P1&#x3001;P5&#x3001;P6&#x3002;</li>
<li><strong>&#x201C;&#x8D64;&#x58C1;&#x4E4B;&#x6218;&#x201D;</strong> &#x547D;&#x4E2D; P2&#x3002;</li>
</ul>
<p>&#x4F46;&#x8FD9;&#x6837;&#x53EA;&#x80FD;&#x627E;&#x5230;&#x76F4;&#x63A5;&#x5305;&#x542B;&#x5173;&#x952E;&#x8BCD;&#x7684;&#x6BB5;&#x843D;&#x3002;&#x6BD4;&#x5982;&#xFF0C;P2 &#x63D0;&#x5230;&#x4E86;&#x8BF8;&#x845B;&#x4EAE;&#x548C;&#x5468;&#x745C;&#xFF0C;&#x5374;&#x6CA1;&#x6709;&#x63D0;&#x5230;&#x5218;&#x5907;&#xFF1B;P5 &#x63D0;&#x5230;&#x4E86;&#x5173;&#x7FBD;&#x548C;&#x5218;&#x5907;&#xFF0C;&#x5374;&#x6CA1;&#x6709;&#x63D0;&#x5230;&#x8D64;&#x58C1;&#x4E4B;&#x6218;&#x3002;</p>
<p>&#x6240;&#x4EE5;&#x53EA;&#x770B;&#x5173;&#x952E;&#x8BCD;&#xFF0C;&#x5C31;&#x5F88;&#x96BE;&#x628A;&#x5206;&#x6563;&#x7684;&#x4FE1;&#x606F;&#x8054;&#x7CFB;&#x8D77;&#x6765;&#x7EFC;&#x5408;&#x8BC4;&#x4F30;&#x3002;</p>
<p>&#x6211;&#x4EEC;&#x628A;&#x4E0E;&#x95EE;&#x9898;&#x6709;&#x5173;&#x7684;&#x5B9E;&#x4F53;&#x8FDE;&#x8D77;&#x6765;&#x3002;&#x6BCF;&#x4E00;&#x884C;&#x662F;&#x4E00;&#x7EC4;&#x76F8;&#x90BB;&#x8282;&#x70B9;&#xFF1A;</p>
<blockquote>
<p><strong>&#x5218;&#x5907;</strong> &#x2194; &#x8BF8;&#x845B;&#x4EAE;&#x3001;&#x5173;&#x7FBD;&#x3001;&#x5F20;&#x98DE;<br>
<strong>&#x8D64;&#x58C1;&#x4E4B;&#x6218;</strong> &#x2194; &#x8BF8;&#x845B;&#x4EAE;&#x3001;&#x5173;&#x7FBD;&#x3001;&#x5468;&#x745C;<br>
<strong>&#x5B59;&#x6743;</strong> &#x2194; &#x5468;&#x745C;</p>
</blockquote>
<p>&#x8FD9;&#x91CC;&#x628A;&#x5173;&#x7FBD;&#x5728;&#x534E;&#x5BB9;&#x9053;&#x7684;&#x60C5;&#x8282;&#x5F52;&#x5230;&#x8D64;&#x58C1;&#x4E4B;&#x6218;&#x7684;&#x76F8;&#x5173;&#x8D44;&#x6599;&#x4E2D;&#x3002;&#x987A;&#x7740;&#x8FDE;&#x7EBF;&#x770B;&#xFF0C;<strong>&#x8BF8;&#x845B;&#x4EAE;&#x548C;&#x5173;&#x7FBD;&#x540C;&#x65F6;&#x8FDE;&#x7740;&#x5218;&#x5907;&#x4E0E;&#x8D64;&#x58C1;&#x4E4B;&#x6218;</strong>&#x3002;</p>
<p>&#x6709;&#x4E86;&#x8FD9;&#x5F20;&#x56FE;&#xFF0C;&#x539F;&#x672C;&#x5206;&#x6563;&#x5728;&#x4E0D;&#x540C;&#x6BB5;&#x843D;&#x4E2D;&#x7684;&#x4FE1;&#x606F;&#x5C31;&#x88AB;&#x8FDE;&#x63A5;&#x8D77;&#x6765;&#x4E86;&#x3002;</p>
<p>&#x63A5;&#x4E0B;&#x6765;&#xFF0C;&#x6211;&#x4EEC;&#x770B;&#x770B; PageRank &#x548C; PPR &#x5728;&#x540C;&#x4E00;&#x4E2A;&#x95EE;&#x9898;&#x4E0A;&#x7684;&#x4E0D;&#x540C;&#x8BA1;&#x5206;&#x7B56;&#x7565;</p>
<h2 id="&#x4E09;&#x3001;&#x666E;&#x901A; PageRank&#xFF1A;&#x5206;&#x6570;&#x5206;&#x7ED9;&#x6574;&#x4E2A;&#x7F51;&#x7EDC;"><a href="#&#x4E09;&#x3001;&#x666E;&#x901A; PageRank&#xFF1A;&#x5206;&#x6570;&#x5206;&#x7ED9;&#x6574;&#x4E2A;&#x7F51;&#x7EDC;"></a>&#x4E09;&#x3001;&#x666E;&#x901A; PageRank&#xFF1A;&#x5206;&#x6570;&#x5206;&#x7ED9;&#x6574;&#x4E2A;&#x7F51;&#x7EDC;</h2>
<p>&#x5148;&#x56DE;&#x987E;&#x4E00;&#x4E0B;&#x666E;&#x901A; PageRank &#x7684;&#x8BA1;&#x7B97;&#x601D;&#x8DEF;&#x3002;</p>
<p>&#x5047;&#x8BBE;&#x56FE;&#x4E2D;&#x6709; 7 &#x4E2A;&#x8282;&#x70B9;&#xFF1A;</p>
<p>&#x5218;&#x5907;&#x3001;&#x8BF8;&#x845B;&#x4EAE;&#x3001;&#x5173;&#x7FBD;&#x3001;&#x5F20;&#x98DE;&#x3001;&#x5B59;&#x6743;&#x3001;&#x5468;&#x745C;&#x3001;&#x8D64;&#x58C1;&#x4E4B;&#x6218;&#x3002;</p>
<p>&#x6211;&#x4EEC;&#x628A;&#x603B;&#x5206;&#x8BBE;&#x4E3A; 100 &#x5206;&#xFF0C;&#x521D;&#x59CB;&#x65F6;&#x5E73;&#x5747;&#x5206;&#x7ED9;&#x8FD9; 7 &#x4E2A;&#x8282;&#x70B9;&#xFF0C;&#x6BCF;&#x4E2A;&#x8282;&#x70B9;&#x7EA6; <strong>14.29 &#x5206;</strong>&#x3002;</p>
<p>&#x6BCF;&#x4E00;&#x8F6E;&#x5206;&#x6570;&#x5206;&#x914D;&#x65F6;&#xFF0C;&#x6BCF;&#x4E2A;&#x8282;&#x70B9;&#x90FD;&#x4F1A;&#x62FF;&#x51FA;&#x81EA;&#x5DF1;&#x7684;&#x5206;&#x6570;&#xFF1A;</p>
<ul>
<li>80% &#x6CBF;&#x7740;&#x5173;&#x7CFB;&#x8FB9;&#x4F20;&#x64AD;&#xFF0C;&#x5E73;&#x5747;&#x5206;&#x7ED9;&#x76F8;&#x90BB;&#x8282;&#x70B9;&#x3002;</li>
<li>20% &#x901A;&#x8FC7;&#x968F;&#x673A;&#x8DF3;&#x8F6C;&#xFF0C;&#x5E73;&#x5747;&#x5206;&#x7ED9;&#x56FE;&#x4E2D;&#x7684;&#x6240;&#x6709;&#x8282;&#x70B9;&#x3002;</li>
</ul>
<p>&#x4F8B;&#x5982;&#xFF0C;&#x5218;&#x5907;&#x7684; <strong>14.29 &#x5206;</strong>&#x5206;&#x4E24;&#x8DEF;&#x53D1;&#x51FA;&#xFF1A;</p>
<blockquote>
<p><strong>&#x6CBF;&#x8FB9; 80% &#xB7; 11.43 &#x5206;</strong><br>
&#x2192; &#x8BF8;&#x845B;&#x4EAE;&#x3001;&#x5173;&#x7FBD;&#x3001;&#x5F20;&#x98DE;&#x5404; <strong>3.81 &#x5206;</strong></p>
<p><strong>&#x8DF3;&#x8F6C; 20% &#xB7; 2.86 &#x5206;</strong><br>
&#x2192; &#x5168;&#x56FE; 7 &#x4E2A;&#x8282;&#x70B9;&#x5404; <strong>0.41 &#x5206;</strong></p>
</blockquote>
<p>&#x5176;&#x4ED6;&#x8282;&#x70B9;&#x4E5F;&#x6309;&#x7167;&#x76F8;&#x540C;&#x7684;&#x89C4;&#x5219;&#x5206;&#x914D;&#x81EA;&#x5DF1;&#x7684;&#x5206;&#x6570;&#x3002;</p>
<p>&#x6BCF;&#x4E00;&#x8F6E;&#x90FD;&#x662F; <strong>&#x5206;&#x51FA;&#x624B;&#x4E0A;&#x7684;&#x5206;&#x6570; &#x2192; &#x52A0;&#x603B;&#x6536;&#x5230;&#x7684;&#x5206;&#x6570; &#x2192; &#x5F00;&#x59CB;&#x4E0B;&#x4E00;&#x8F6E;</strong>&#x3002;&#x91CD;&#x590D;&#x5230;&#x5206;&#x6570;&#x8D8B;&#x4E8E;&#x7A33;&#x5B9A;&#xFF0C;&#x5C31;&#x5F97;&#x5230; PageRank &#x7684;&#x7A33;&#x6001;&#x5206;&#x6570;&#x3002;</p>
<p>&#x666E;&#x901A; PageRank &#x5173;&#x6CE8;&#x6574;&#x4E2A;&#x7F51;&#x7EDC;&#x7684;&#x7ED3;&#x6784;&#xFF1A;&#x4E00;&#x4E2A;&#x8282;&#x70B9;&#x4E0E;&#x591A;&#x5C11;&#x8282;&#x70B9;&#x76F8;&#x8FDE;&#xFF0C;&#x4EE5;&#x53CA;&#x8FDE;&#x63A5;&#x5B83;&#x7684;&#x8282;&#x70B9;&#x6709;&#x591A;&#x91CD;&#x8981;&#x3002;</p>
<p>&#x4F46;&#x5B83;&#x6709;&#x4E00;&#x4E2A;&#x7279;&#x70B9;&#xFF1A;&#x65E0;&#x8BBA;&#x6211;&#x4EEC;&#x63D0;&#x51FA;&#x4EC0;&#x4E48;&#x95EE;&#x9898;&#xFF0C;&#x968F;&#x673A;&#x8DF3;&#x8F6C;&#x7684;&#x5206;&#x6570;&#x59CB;&#x7EC8;&#x5E73;&#x5747;&#x5206;&#x7ED9;&#x5168;&#x56FE;&#x6240;&#x6709;&#x8282;&#x70B9;&#x3002;&#x95EE;&#x9898;&#x91CD;&#x8981;&#x6027;&#x5728;&#x6700;&#x7EC8;&#x7684;&#x7A33;&#x6001;&#x5F97;&#x5206;&#x4E2D;&#x5E76;&#x672A;&#x4F53;&#x73B0;&#x51FA;&#x6765;</p>
<h2 id="&#x56DB;&#x3001;PPR&#xFF1A;&#x8BA9;&#x5206;&#x6570;&#x56F4;&#x7ED5;&#x5F53;&#x524D;&#x95EE;&#x9898;&#x4F20;&#x64AD;"><a href="#&#x56DB;&#x3001;PPR&#xFF1A;&#x8BA9;&#x5206;&#x6570;&#x56F4;&#x7ED5;&#x5F53;&#x524D;&#x95EE;&#x9898;&#x4F20;&#x64AD;"></a>&#x56DB;&#x3001;PPR&#xFF1A;&#x8BA9;&#x5206;&#x6570;&#x56F4;&#x7ED5;&#x5F53;&#x524D;&#x95EE;&#x9898;&#x4F20;&#x64AD;</h2>
<p>&#x5047;&#x8BBE;&#x73B0;&#x5728;&#x7684;&#x95EE;&#x9898;&#x662F;&#xFF1A;</p>
<p>&#x201C;&#x5218;&#x5907;&#x9635;&#x8425;&#x91CC;&#xFF0C;&#x54EA;&#x4E9B;&#x4EBA;&#x548C;&#x8D64;&#x58C1;&#x4E4B;&#x6218;&#x6709;&#x5173;&#xFF1F;&#x201D;</p>
<p>&#x6211;&#x4EEC;&#x771F;&#x6B63;&#x5173;&#x5FC3;&#x7684;&#x662F;&#x4E24;&#x4E2A;&#x8282;&#x70B9;&#xFF1A;</p>
<ul>
<li>&#x5218;&#x5907;</li>
<li>&#x8D64;&#x58C1;&#x4E4B;&#x6218;</li>
</ul>
<p>&#x90A3;&#x4E48;&#xFF0C;&#x80FD;&#x4E0D;&#x80FD;&#x8BA9;&#x5206;&#x6570;&#x4ECE;&#x8FD9;&#x4E24;&#x4E2A;&#x8282;&#x70B9;&#x51FA;&#x53D1;&#xFF0C;&#x5E76;&#x4F18;&#x5148;&#x5728;&#x5B83;&#x4EEC;&#x5468;&#x56F4;&#x4F20;&#x64AD;&#xFF1F;&#x8FD9;&#x5C31;&#x662F; PPR &#x7684;&#x8BBE;&#x8BA1;&#x601D;&#x8DEF;&#x3002;</p>
<p>&#x5B83;&#x548C;&#x666E;&#x901A; PageRank &#x7684;&#x5206;&#x6570;&#x4F20;&#x64AD;&#x89C4;&#x5219;&#x57FA;&#x672C;&#x76F8;&#x540C;&#xFF0C;&#x4ECD;&#x7136;&#x662F;&#xFF1A;</p>
<ul>
<li>80% &#x6CBF;&#x7740;&#x5173;&#x7CFB;&#x8FB9;&#x4F20;&#x64AD;&#x3002;</li>
<li>20% &#x901A;&#x8FC7;&#x968F;&#x673A;&#x8DF3;&#x8F6C;&#x91CD;&#x65B0;&#x5206;&#x914D;&#x3002;</li>
</ul>
<p>&#x552F;&#x4E00;&#x5173;&#x952E;&#x7684;&#x533A;&#x522B;&#x662F;&#xFF1A;<strong>&#x968F;&#x673A;&#x8DF3;&#x8F6C;&#x65F6;&#xFF0C;&#x5206;&#x6570;&#x4E0D;&#x518D;&#x5E73;&#x5747;&#x5206;&#x7ED9;&#x5168;&#x56FE;&#xFF0C;&#x800C;&#x662F;&#x56DE;&#x5230;&#x5F53;&#x524D;&#x95EE;&#x9898;&#x6307;&#x5B9A;&#x7684;&#x79CD;&#x5B50;&#x8282;&#x70B9;&#x3002;</strong></p>
<p>&#x8FD9;&#x91CC;&#xFF0C;&#x6211;&#x4EEC;&#x628A;&#x5218;&#x5907;&#x548C;&#x8D64;&#x58C1;&#x4E4B;&#x6218;&#x4F5C;&#x4E3A;&#x79CD;&#x5B50;&#x8282;&#x70B9;&#xFF0C;&#x521D;&#x59CB;&#x5206;&#x6570;<strong>&#x5404; 50 &#x5206;</strong>&#xFF0C;&#x5176;&#x4ED6;&#x8282;&#x70B9;&#x4ECE; <strong>0 &#x5206;</strong>&#x5F00;&#x59CB;&#x3002;</p>
<p><strong>&#x7B2C;&#x4E00;&#x8F6E; &#xB7; &#x6CBF;&#x8FB9;&#x4F20;&#x64AD; 80%</strong></p>
<blockquote>
<p><strong>&#x5218;&#x5907;</strong>&#x62FF;&#x51FA; 40 &#x5206;<br>
&#x2192; <strong>&#x8BF8;&#x845B;&#x4EAE;&#x3001;&#x5173;&#x7FBD;</strong>&#x3001;&#x5F20;&#x98DE;&#x5404; 13.33 &#x5206;</p>
<p><strong>&#x8D64;&#x58C1;&#x4E4B;&#x6218;</strong>&#x62FF;&#x51FA; 40 &#x5206;<br>
&#x2192; <strong>&#x8BF8;&#x845B;&#x4EAE;&#x3001;&#x5173;&#x7FBD;</strong>&#x3001;&#x5468;&#x745C;&#x5404; 13.33 &#x5206;</p>
</blockquote>
<p><strong>&#x7B2C;&#x4E00;&#x8F6E; &#xB7; &#x968F;&#x673A;&#x8DF3;&#x8F6C; 20%</strong></p>
<blockquote>
<p>&#x4E24;&#x4E2A;&#x79CD;&#x5B50;&#x5404;&#x62FF;&#x51FA; 10 &#x5206;&#xFF0C;&#x5408;&#x8BA1; <strong>20 &#x5206;</strong><br>
&#x2192; <strong>&#x5218;&#x5907;&#x3001;&#x8D64;&#x58C1;&#x4E4B;&#x6218;</strong>&#x5404;&#x6536;&#x5230; 10 &#x5206;</p>
</blockquote>
<p>&#x7B2C;&#x4E00;&#x8F6E;&#x5206;&#x914D;&#x5B8C;&#x6210;&#x540E;&#xFF0C;&#x628A;&#x6240;&#x6709;&#x8282;&#x70B9;&#x6536;&#x5230;&#x7684;&#x5206;&#x6570;&#x52A0;&#x8D77;&#x6765;&#xFF1A;</p>
<table>
<thead>
<tr>
<th>&#x8282;&#x70B9;</th>
<th>&#x7B2C;&#x4E00;&#x8F6E;&#x5F97;&#x5206;</th>
</tr>
</thead>
<tbody>
<tr>
<td>&#x8BF8;&#x845B;&#x4EAE;&#x3001;&#x5173;&#x7FBD;</td>
<td>&#x5404; <strong>26.67</strong> &#x5206;</td>
</tr>
<tr>
<td>&#x5F20;&#x98DE;&#x3001;&#x5468;&#x745C;</td>
<td>&#x5404; 13.33 &#x5206;</td>
</tr>
<tr>
<td>&#x5218;&#x5907;&#x3001;&#x8D64;&#x58C1;&#x4E4B;&#x6218;</td>
<td>&#x5404; 10 &#x5206;</td>
</tr>
<tr>
<td>&#x5B59;&#x6743;</td>
<td>0 &#x5206;</td>
</tr>
</tbody>
</table>
<p>&#x7B2C;&#x4E00;&#x8F6E;&#x7ED3;&#x675F;&#x540E;&#xFF0C;&#x8BF8;&#x845B;&#x4EAE;&#x548C;&#x5173;&#x7FBD;&#x90FD;&#x5F97;&#x5230;&#x4E86;&#x8F83;&#x9AD8;&#x7684;&#x5206;&#x6570;&#x3002;&#x56E0;&#x4E3A;&#x5B83;&#x4EEC;&#x540C;&#x65F6;&#x8FDE;&#x63A5;&#x7740;&#x4E24;&#x4E2A;&#x79CD;&#x5B50;&#x8282;&#x70B9;&#xFF1A;&#x5218;&#x5907;&#x548C;&#x8D64;&#x58C1;&#x4E4B;&#x6218;&#x3002;</p>
<p>&#x5230;&#x4E86;&#x7B2C;&#x4E8C;&#x8F6E;&#xFF0C;&#x521A;&#x6536;&#x5230;&#x5206;&#x6570;&#x7684;&#x8BF8;&#x845B;&#x4EAE;&#x4E5F;&#x5F00;&#x59CB;&#x5411;&#x5916;&#x4F20;&#x64AD;&#xFF1A;</p>
<blockquote>
<p><strong>&#x8BF8;&#x845B;&#x4EAE; &#xB7; 26.67 &#x5206;</strong><br>
&#x6CBF;&#x8FB9;&#x5206;&#x51FA;&#x7EA6; 21.33 &#x5206;<br>
&#x2192; <strong>&#x5218;&#x5907;&#x3001;&#x8D64;&#x58C1;&#x4E4B;&#x6218;</strong>&#x5404;&#x5F97;&#x7EA6; 10.67 &#x5206;</p>
</blockquote>
<p>&#x4E0E;&#x6B64;&#x540C;&#x65F6;&#xFF0C;&#x6BCF;&#x8F6E;&#x4ECD;&#x7136;&#x4F1A;&#x6709; 20 &#x5206;&#x901A;&#x8FC7;&#x968F;&#x673A;&#x8DF3;&#x8F6C;&#x56DE;&#x5230;&#x4E24;&#x4E2A;&#x79CD;&#x5B50;&#x8282;&#x70B9;&#xFF0C;&#x5404;&#x5206;&#x914D; 10 &#x5206;&#x3002;</p>
<p>&#x8FD9;&#x6837;&#x4E00;&#x8F6E;&#x4E00;&#x8F6E;&#x5730;&#x8BA1;&#x7B97;&#x4E0B;&#x53BB;&#xFF0C;&#x5206;&#x6570;&#x4F1A;&#x5728;&#x5173;&#x7CFB;&#x7F51;&#x7EDC;&#x4E2D;&#x4E0D;&#x65AD;&#x4F20;&#x64AD;&#xFF0C;&#x6700;&#x7EC8;&#x9010;&#x6E10;&#x8D8B;&#x4E8E;&#x7A33;&#x5B9A;&#x3002;</p>
<p><strong>&#x8FD9;&#x65F6;&#x5206;&#x6570;&#x8F83;&#x9AD8;&#x7684;&#x8282;&#x70B9;&#xFF0C;&#x5728;&#x5F53;&#x524D;&#x95EE;&#x9898;&#x6240;&#x5173;&#x6CE8;&#x7684;&#x5173;&#x7CFB;&#x7F51;&#x7EDC;&#x4E2D;&#x66F4;&#x52A0;&#x91CD;&#x8981;&#x3002;</strong></p>
<h2 id="&#x4E94;&#x3001;&#x666E;&#x901A; PageRank &#x548C; PPR &#x6709;&#x4EC0;&#x4E48;&#x533A;&#x522B;&#xFF1F;"><a href="#&#x4E94;&#x3001;&#x666E;&#x901A; PageRank &#x548C; PPR &#x6709;&#x4EC0;&#x4E48;&#x533A;&#x522B;&#xFF1F;"></a>&#x4E94;&#x3001;&#x666E;&#x901A; PageRank &#x548C; PPR &#x6709;&#x4EC0;&#x4E48;&#x533A;&#x522B;&#xFF1F;</h2>
<p>&#x4E24;&#x8005;&#x7684;&#x5206;&#x6570;&#x4F20;&#x64AD;&#x89C4;&#x5219;&#x5176;&#x5B9E;&#x975E;&#x5E38;&#x63A5;&#x8FD1;&#xFF0C;&#x6838;&#x5FC3;&#x533A;&#x522B;&#x53EA;&#x6709;&#x4E00;&#x4E2A;&#xFF1A;&#x968F;&#x673A;&#x8DF3;&#x8F6C;&#x65F6;&#xFF0C;&#x5206;&#x6570;&#x56DE;&#x5230;&#x54EA;&#x91CC;&#x3002;</p>
<table>
<thead>
<tr>
<th>&#x6BCF;&#x8F6E;&#x5206;&#x914D;</th>
<th>&#x666E;&#x901A; PageRank</th>
<th>PPR</th>
</tr>
</thead>
<tbody>
<tr>
<td>&#x6CBF;&#x8FB9;&#x4F20;&#x64AD; 80%</td>
<td>&#x76F8;&#x90BB;&#x8282;&#x70B9;</td>
<td>&#x76F8;&#x90BB;&#x8282;&#x70B9;</td>
</tr>
<tr>
<td>&#x968F;&#x673A;&#x8DF3;&#x8F6C; 20%</td>
<td>&#x5168;&#x90E8;&#x8282;&#x70B9;</td>
<td>&#x5218;&#x5907;&#x3001;&#x8D64;&#x58C1;&#x4E4B;&#x6218;</td>
</tr>
</tbody>
</table>
<p>&#x666E;&#x901A; PageRank &#x7684;&#x968F;&#x673A;&#x8DF3;&#x8F6C;&#x9762;&#x5411;&#x6574;&#x4E2A;&#x7F51;&#x7EDC;&#xFF0C;&#x56E0;&#x6B64;&#x5F97;&#x5230;&#x7684;&#x662F;&#x76F8;&#x5BF9;&#x5168;&#x5C40;&#x7684;&#x8282;&#x70B9;&#x91CD;&#x8981;&#x6027;&#x3002;</p>
<p>PPR &#x7684;&#x968F;&#x673A;&#x8DF3;&#x8F6C;&#x5219;&#x56DE;&#x5230;&#x5F53;&#x524D;&#x95EE;&#x9898;&#x6307;&#x5B9A;&#x7684;&#x79CD;&#x5B50;&#x8282;&#x70B9;&#xFF0C;&#x56E0;&#x6B64;&#x5F97;&#x5230;&#x7684;&#x662F;&#x56F4;&#x7ED5;&#x5F53;&#x524D;&#x95EE;&#x9898;&#x7684;&#x8282;&#x70B9;&#x91CD;&#x8981;&#x6027;&#x3002;</p>
<p>&#x5982;&#x679C;&#x628A;&#x95EE;&#x9898;&#x6362;&#x6210;&#xFF1A;&#x201C;&#x5B59;&#x6743;&#x548C;&#x8D64;&#x58C1;&#x4E4B;&#x6218;&#x4E4B;&#x95F4;&#x6709;&#x54EA;&#x4E9B;&#x76F8;&#x5173;&#x4EBA;&#x7269;&#xFF1F;&#x201D;&#xFF0C;&#x5219;&#x53EA;&#x9700;&#x8981;&#x628A;&#x968F;&#x673A;&#x8DF3;&#x8F6C;&#x7684;&#x843D;&#x70B9;&#x6539;&#x6210;&#x5B59;&#x6743;&#x548C;&#x8D64;&#x58C1;&#x4E4B;&#x6218;&#x3002;</p>
<p>&#x540C;&#x4E00;&#x5F20;&#x56FE;&#xFF0C;&#x5173;&#x7CFB;&#x6CA1;&#x6709;&#x53D8;&#x5316;&#xFF0C;&#x6CBF;&#x8FB9;&#x4F20;&#x64AD;&#x89C4;&#x5219;&#x6CA1;&#x6709;&#x53D8;&#x5316;&#xFF0C;&#x53EA;&#x6539;&#x53D8;&#x968F;&#x673A;&#x8DF3;&#x8F6C;&#x7684;&#x76EE;&#x6807;&#xFF0C;&#x6700;&#x7EC8;&#x7A33;&#x5B9A;&#x4E0B;&#x6765;&#x7684;&#x5206;&#x6570;&#x5206;&#x5E03;&#x5C31;&#x4F1A;&#x4E0D;&#x540C;&#xFF08;&#x56F4;&#x7ED5;&#x4E0D;&#x540C;&#x95EE;&#x9898;&#x6838;&#x5FC3;&#x8FDB;&#x884C;&#x5206;&#x914D;&#xFF09;&#x3002;</p>
<h2 id="&#x516D;&#x3001;&#x4ECE; PPR &#x5230; HippoRAG"><a href="#&#x516D;&#x3001;&#x4ECE; PPR &#x5230; HippoRAG"></a>&#x516D;&#x3001;&#x4ECE; PPR &#x5230; HippoRAG</h2>
<p>PPR &#x7B56;&#x7565;&#x662F;&#x5728;&#x4E00;&#x5806;&#x4FE1;&#x606F;&#x4E2D;&#x5BFB;&#x627E;&#x66F4;&#x503C;&#x5F97;&#x5173;&#x6CE8;&#x7684;&#x8282;&#x70B9;&#x3002;&#x533A;&#x522B;&#x5728;&#x4E8E;&#x5B83;&#x628A;&#x8282;&#x70B9;&#x653E;&#x8FDB;&#x5173;&#x7CFB;&#x7F51;&#x7EDC;&#x4E2D;&#xFF0C;&#x518D;&#x7ED3;&#x5408;&#x5F53;&#x524D;&#x95EE;&#x9898;&#x8BA1;&#x7B97;&#x91CD;&#x8981;&#x6027;&#x3002;</p>
<p>HippoRAG &#x628A;&#x8FD9;&#x79CD;&#x601D;&#x8DEF;&#x7528;&#x4E8E;&#x77E5;&#x8BC6;&#x68C0;&#x7D22;&#xFF1A;&#x901A;&#x8FC7;&#x77E5;&#x8BC6;&#x56FE;&#x8C31;&#x8FDE;&#x63A5;&#x5206;&#x6563;&#x7684;&#x4FE1;&#x606F;&#xFF0C;&#x518D;&#x501F;&#x52A9; PPR &#x627E;&#x51FA;&#x503C;&#x5F97;&#x5173;&#x6CE8;&#x7684;&#x8282;&#x70B9;&#xFF0C;&#x4E3A;&#x8BED;&#x8A00;&#x6A21;&#x578B;&#x63D0;&#x4F9B;&#x66F4;&#x8D34;&#x8FD1;&#x5F53;&#x524D;&#x95EE;&#x9898;&#x7684;&#x4E0A;&#x4E0B;&#x6587;&#x548C;&#x8BC1;&#x636E;&#x3002;</p>
<p>&#x6838;&#x5FC3;&#x673A;&#x5236;&#xFF1A;<strong>&#x68C0;&#x7D22;&#x9664;&#x4E86;&#x6BD4;&#x8F83;&#x5355;&#x70B9;&#x76F8;&#x4F3C;&#x5EA6;&#xFF0C;&#x8FD8;&#x4F1A;&#x6CBF;&#x7740;&#x5173;&#x7CFB;&#x7F51;&#x7EDC;&#x5224;&#x65AD;&#x54EA;&#x4E9B;&#x4FE1;&#x606F;&#x66F4;&#x503C;&#x5F97;&#x5173;&#x6CE8;&#x3002;</strong></p>
<h2 id="&#x53C2;&#x8003;&#x8D44;&#x6599;"><a href="#&#x53C2;&#x8003;&#x8D44;&#x6599;"></a>&#x53C2;&#x8003;&#x8D44;&#x6599;</h2>
<ol>
<li>NetworkX&#xFF0C;pagerank &#x7684; personalization&#x3001;alpha &#x4E0E;&#x8FED;&#x4EE3;&#x8BF4;&#x660E;&#xFF1A;https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.link_analysis.pagerank_alg.pagerank.html</li>
</ol>
<p><em>LZ AI Note&#xFF5C;&#x8BB0;&#x5F55;&#x73B0;&#x8C61;&#xFF0C;&#x8FFD;&#x95EE;&#x672C;&#x8D28;&#x3002;&#x590D;&#x6742;&#x7684;&#x4E8B;&#x60C5;&#xFF0C;&#x7B80;&#x5355;&#x8BF4;&#x3002;</em></p>
`,E=[{level:1,title:"从网页排名到知识检索：PPR，PageRank 的另一种用法",children:[{level:2,title:"一、从 PageRank 到 PPR",children:[]},{level:2,title:"二、先把文本变成关系网络",children:[]},{level:2,title:"三、普通 PageRank：分数分给整个网络",children:[]},{level:2,title:"四、PPR：让分数围绕当前问题传播",children:[]},{level:2,title:"五、普通 PageRank 和 PPR 有什么区别？",children:[]},{level:2,title:"六、从 PPR 到 HippoRAG",children:[]},{level:2,title:"参考资料",children:[]}]}];export{x as attributes,F as html,E as nestedHeaders};
