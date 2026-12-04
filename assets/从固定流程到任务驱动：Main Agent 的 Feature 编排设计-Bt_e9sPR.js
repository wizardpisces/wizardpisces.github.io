const x={title:"从固定流程到任务驱动：Main Agent 的 Feature 编排设计",description:"按可验收的 Feature 组织交付，只让真实的开发依赖阻塞执行，让人更早确认结果、让变更只影响相关节点。"},F=`<h1 id="&#x4ECE;&#x56FA;&#x5B9A;&#x6D41;&#x7A0B;&#x5230;&#x4EFB;&#x52A1;&#x9A71;&#x52A8;&#xFF1A;Main Agent &#x7684; Feature &#x7F16;&#x6392;&#x8BBE;&#x8BA1;"><a href="#&#x4ECE;&#x56FA;&#x5B9A;&#x6D41;&#x7A0B;&#x5230;&#x4EFB;&#x52A1;&#x9A71;&#x52A8;&#xFF1A;Main Agent &#x7684; Feature &#x7F16;&#x6392;&#x8BBE;&#x8BA1;"></a>&#x4ECE;&#x56FA;&#x5B9A;&#x6D41;&#x7A0B;&#x5230;&#x4EFB;&#x52A1;&#x9A71;&#x52A8;&#xFF1A;Main Agent &#x7684; Feature &#x7F16;&#x6392;&#x8BBE;&#x8BA1;</h1>
<h2 id="&#x4ECE;&#x5355;&#x70B9;&#x4EFB;&#x52A1;&#x56FA;&#x5B9A;&#x9636;&#x6BB5;&#x963B;&#x585E;&#x5F0F;&#x63A8;&#x8FDB;&#x5230;&#x591A;&#x70B9;&#x6301;&#x7EED;&#x4EA4;&#x4ED8;"><a href="#&#x4ECE;&#x5355;&#x70B9;&#x4EFB;&#x52A1;&#x56FA;&#x5B9A;&#x9636;&#x6BB5;&#x963B;&#x585E;&#x5F0F;&#x63A8;&#x8FDB;&#x5230;&#x591A;&#x70B9;&#x6301;&#x7EED;&#x4EA4;&#x4ED8;"></a>&#x4ECE;&#x5355;&#x70B9;&#x4EFB;&#x52A1;&#x56FA;&#x5B9A;&#x9636;&#x6BB5;&#x963B;&#x585E;&#x5F0F;&#x63A8;&#x8FDB;&#x5230;&#x591A;&#x70B9;&#x6301;&#x7EED;&#x4EA4;&#x4ED8;</h2>
<p>&#x5F53;&#x524D; FE &#x5F00;&#x53D1;&#x5C06;&#x5927;&#x9700;&#x6C42;&#x6295;&#x5165;&#x56FA;&#x5B9A;&#x9636;&#x6BB5;&#x94FE;&#xFF1A;&#x6280;&#x672F;&#x8BBE;&#x8BA1;&#x3001;&#x63A5;&#x53E3;&#x51C6;&#x5907;&#x3001;&#x4EFB;&#x52A1;&#x62C6;&#x5206;&#x3001;&#x9875;&#x9762;&#x5B9E;&#x73B0;&#x3001;&#x5BA1;&#x6838;&#x4E0E;&#x4EA4;&#x4ED8;&#x3002;&#x65E0;&#x5B9E;&#x9645;&#x4F9D;&#x8D56;&#x7684;&#x5DE5;&#x4F5C;&#x88AB;&#x5F3A;&#x5236;&#x4E32;&#x884C;&#xFF0C;&#x4EBA;&#x5DE5;&#x5230;&#x6700;&#x540E;&#x624D;&#x770B;&#x5230;&#x7ED3;&#x679C;&#xFF1B;Website&#x3001;RN &#x5171;&#x7528;&#x7684; BFF &#x53D8;&#x5316;&#x540E;&#xFF0C;&#x4E0B;&#x6E38;&#x53C8;&#x5BB9;&#x6613;&#x4ECE;&#x5165;&#x53E3;&#x91CD;&#x8DD1;&#x3002;</p>
<pre><code class="language-text">&#x65E7;&#xFF1A;&#x6574;&#x5355; &#x2192; &#x8BBE;&#x8BA1; &#x2192; &#x63A5;&#x53E3; &#x2192; &#x62C6;&#x4EFB;&#x52A1; &#x2192; &#x9875;&#x9762;&#x5B9E;&#x73B0; &#x2192; &#x4EBA;&#x9A8C;&#x6536;
                        &#x65E0;&#x5173;&#x5DE5;&#x4F5C;&#x4E5F;&#x5728;&#x7B49;&#xFF1B;&#x4E0A;&#x6E38;&#x4E00;&#x53D8;&#xFF0C;&#x4E0B;&#x6E38;&#x5BB9;&#x6613;&#x6574;&#x6BB5;&#x91CD;&#x8DD1;&#xFF1B;&#x800C;&#x4E14;&#x9519;&#x8BEF;&#x5F88;&#x5BB9;&#x6613;&#x7D2F;&#x79EF;

&#x65B0;&#xFF1A;&#x6574;&#x5355; &#x2192; Plan &#x62C6;&#x591A; Feature &#x2192; &#x4EBA;&#x786E;&#x8BA4; Feature &#x2192; Drive &#x63A8;&#x8FDB;&#x8282;&#x70B9; &#x2192; &#x4EBA;&#x9A8C;&#x6536;&#x8BE5; Feature
</code></pre>
<p>Feature &#x662F;&#x4E00;&#x7247;&#x53EF;&#x72EC;&#x7ACB;&#x5BA1;&#x9605;&#x548C;&#x9A8C;&#x6536;&#x7684;&#x7528;&#x6237;&#x7ED3;&#x679C;&#x3002;Main&#xFF08;&#x5DE5;&#x7A0B;&#x4E2D;&#x79F0; Super Agent&#xFF09;&#x6309; Feature &#x7EC4;&#x7EC7;&#x4EA4;&#x4ED8;&#xFF0C;&#x4E0D;&#x8BA9;&#x65E0;&#x5173;&#x5DE5;&#x4F5C;&#x4E92;&#x76F8;&#x7B49;&#x5F85;&#x3002;&#x62C6;&#x5206;&#x7B56;&#x7565;&#x89C1;<a href="./Feature%20%E9%A9%B1%E5%8A%A8%E7%9A%84%20Agent%20%E5%BC%80%E5%8F%91%EF%BC%9A%E5%9E%82%E7%9B%B4%E4%BA%A4%E4%BB%98%E4%B8%8E%E5%B1%80%E9%83%A8%E5%8F%8D%E9%A6%88%E9%97%AD%E7%8E%AF.md">Feature &#x5782;&#x76F4;&#x4EA4;&#x4ED8;</a>&#x3002;</p>
<h2 id="&#x6838;&#x5FC3;&#x6570;&#x636E;&#x7ED3;&#x6784;&#xFF1A;&#x4E00;&#x4EFD; Plan&#xFF0C;&#x4E24;&#x5F20;&#x56FE;"><a href="#&#x6838;&#x5FC3;&#x6570;&#x636E;&#x7ED3;&#x6784;&#xFF1A;&#x4E00;&#x4EFD; Plan&#xFF0C;&#x4E24;&#x5F20;&#x56FE;"></a>&#x6838;&#x5FC3;&#x6570;&#x636E;&#x7ED3;&#x6784;&#xFF1A;&#x4E00;&#x4EFD; Plan&#xFF0C;&#x4E24;&#x5F20;&#x56FE;</h2>
<pre><code class="language-text">Feature &#x56FE;&#xFF08;&#x6574;&#x5355;&#xFF09;&#xFF1A;  Feature A &#x2500;&#x2500;&#x4E1A;&#x52A1;&#x5173;&#x7CFB;&#x2500;&#x2500;&#x2192; Feature B
                     &#x56DE;&#x7B54;&#x7528;&#x6237;&#x6216;&#x6570;&#x636E;&#x5982;&#x4F55;&#x6D41;&#x8F6C;&#xFF1B;&#x4E0D;&#x9650;&#x5236;&#x5F00;&#x53D1;&#x6D3E;&#x53D1;

Agent &#x56FE;&#xFF08;&#x5355;&#x7247;&#xFF09;&#xFF1A;    &#x8282;&#x70B9; X &#x2500;&#x2500;&#x5FC5;&#x9700;&#x4EA4;&#x4ED8;&#x7269;&#x2500;&#x2500;&#x2192; &#x8282;&#x70B9; Y
                     &#x56DE;&#x7B54;&#x8C01;&#x7B49;&#x8C01;&#x4EA4;&#x4ED8;&#x4EC0;&#x4E48;&#xFF1B;&#x53EA;&#x62E6;&#x5B9E;&#x9645;&#x7F3A;&#x5C11;&#x8F93;&#x5165;&#x7684;&#x8282;&#x70B9;
</code></pre>
<pre><code class="language-text">Plan &#x8F93;&#x5165;&#xFF1A;&#x76EE;&#x6807; + PRD + &#x53EF;&#x9009; Figma + &#x5B50; Agent &#x80FD;&#x529B;&#x76EE;&#x5F55;&#x3014;ID&#x3001;&#x80FD;&#x529B;&#x63CF;&#x8FF0;&#x7B49;&#x7B49;&#x3015;
Plan &#x8F93;&#x51FA;
&#x251C;&#x2500; Feature&#xFF1A;ID&#x3001;&#x76EE;&#x6807;&#x3001;&#x5173;&#x8054;&#x9875;&#x9762;&#x3001;&#x9700;&#x6C42;&#x4F9D;&#x636E;&#x3001;&#x9A8C;&#x6536;&#x6761;&#x4EF6;&#x3001;&#x4E1A;&#x52A1;&#x4E0A;&#x6E38;
&#x2514;&#x2500; &#x6BCF;&#x4E2A; Feature &#x7684; Agent &#x56FE;
   &#x251C;&#x2500; &#x8282;&#x70B9;&#xFF1A;ID&#x3001;&#x6240;&#x5C5E; Feature&#x3001;Agent&#x3001;&#x8282;&#x70B9;&#x76EE;&#x6807;&#x3001;&#x8D1F;&#x8D23;&#x9875;&#x9762;
   &#x2514;&#x2500; &#x5F00;&#x53D1;&#x8FB9;&#xFF1A;&#x4E0A;&#x6E38; &#x2192; &#x4E0B;&#x6E38;&#xFF0C;&#x6CE8;&#x660E;&#x4E0B;&#x6E38;&#x9700;&#x8981;&#x7684;&#x4EA4;&#x4ED8;&#x7269;

Drive&#xFF1A;&#x5DF2;&#x786E;&#x8BA4;&#x7684; Feature &#x7248;&#x672C; + &#x5F53;&#x524D;&#x6267;&#x884C;&#x8BB0;&#x5F55; &#x2192; &#x6D3E;&#x53D1;&#x4E00;&#x4E2A;&#x8282;&#x70B9; / &#x5B8C;&#x6210; / &#x53D7;&#x963B;
</code></pre>
<p>Plan &#x6839;&#x636E;&#x63D0;&#x793A;&#x8BCD;&#x548C;&#x89C4;&#x5212; Skill &#x751F;&#x6210;&#x4E24;&#x7C7B;&#x5173;&#x7CFB;&#xFF1B;&#x5BBF;&#x4E3B;&#x6821;&#x9A8C;&#xFF0C;&#x754C;&#x9762;&#x6E32;&#x67D3;&#x3002;&#x8F93;&#x5165;&#x5DF2;&#x6EE1;&#x8DB3;&#x65F6;&#xFF0C;&#x4E0D;&#x4E3A;&#x51D1;&#x6D41;&#x7A0B;&#x65B0;&#x589E;&#x4E0A;&#x6E38;&#x8282;&#x70B9;&#x3002;</p>
<h2 id="&#x5B50; Agent&#xFF1A;&#x600E;&#x4E48;&#x9886;&#x3001;&#x770B;&#x5230;&#x4EC0;&#x4E48;&#x3001;&#x4EA4;&#x56DE;&#x4EC0;&#x4E48;"><a href="#&#x5B50; Agent&#xFF1A;&#x600E;&#x4E48;&#x9886;&#x3001;&#x770B;&#x5230;&#x4EC0;&#x4E48;&#x3001;&#x4EA4;&#x56DE;&#x4EC0;&#x4E48;"></a>&#x5B50; Agent&#xFF1A;&#x600E;&#x4E48;&#x9886;&#x3001;&#x770B;&#x5230;&#x4EC0;&#x4E48;&#x3001;&#x4EA4;&#x56DE;&#x4EC0;&#x4E48;</h2>
<pre><code class="language-text">Super &#x6309; Agent &#x7C7B;&#x578B;&#x53D1;&#x5E03; &#x2192; &#x5B50; Agent &#x4E3B;&#x52A8;&#x9886;&#x5355;
  &#x9886;&#x5355; = &#x6267;&#x884C; ID + &#x4EFB;&#x52A1; / Feature / &#x8282;&#x70B9; / &#x7248;&#x672C;
    &#x2193; &#x51ED;&#x6267;&#x884C;&#x8EAB;&#x4EFD;&#x9886;&#x53D6;
  &#x8282;&#x70B9;&#x4E0A;&#x4E0B;&#x6587;
  &#x251C;&#x2500; &#x4F4D;&#x7F6E;&#xFF1A;&#x5F53;&#x524D; Feature / &#x8282;&#x70B9; / &#x786E;&#x8BA4;&#x7248;&#x672C;
  &#x251C;&#x2500; &#x8303;&#x56F4;&#xFF1A;&#x8282;&#x70B9;&#x76EE;&#x6807;&#x3001;&#x8D1F;&#x8D23;&#x9875;&#x9762;&#x3001;&#x9A8C;&#x6536;&#x6761;&#x4EF6;
  &#x251C;&#x2500; &#x5168;&#x5C40;&#xFF1A;&#x6574;&#x5355; Feature &#x7D22;&#x5F15;&#x4E0E;&#x4E1A;&#x52A1;&#x5173;&#x7CFB;
  &#x2514;&#x2500; &#x4F9D;&#x636E;&#xFF1A;PRD / &#x8BBE;&#x8BA1;&#x5F15;&#x7528;&#x3001;&#x76F4;&#x63A5;&#x4E0A;&#x4E0B;&#x6E38;&#x3001;&#x5DF2;&#x4EA4;&#x4ED8;&#x4EA7;&#x7269;&#x5F15;&#x7528;
    &#x2193; &#x5728;&#x81EA;&#x5DF1;&#x7684;&#x4ED3;&#x5E93;&#x6267;&#x884C;
  &#x56DE;&#x6267; = &#x6267;&#x884C; ID + &#x72B6;&#x6001; + &#x4EE3;&#x7801;&#x63D0;&#x4EA4; + &#x9A8C;&#x8BC1;&#x8BC1;&#x636E; + &#x4EA4;&#x4ED8;&#x7269;&#x5F15;&#x7528;
</code></pre>
<p><strong>&#x786E;&#x8BA4;&#x7248;&#x5B9A;&#x8303;&#x56F4;&#xFF0C;&#x539F;&#x59CB;&#x6765;&#x6E90;&#x7ED9;&#x4F9D;&#x636E;&#xFF0C;&#x5B9E;&#x9645;&#x4EA7;&#x7269;&#x7ED9;&#x4E0B;&#x6E38;&#x7528;&#x3002;</strong> &#x5B50; Agent &#x6309;&#x9700;&#x53D6;&#x539F;&#x4EF6;&#x3002;</p>
<h2 id="&#x6267;&#x884C;&#x4E0E;&#x53CD;&#x9988;&#x95ED;&#x73AF;"><a href="#&#x6267;&#x884C;&#x4E0E;&#x53CD;&#x9988;&#x95ED;&#x73AF;"></a>&#x6267;&#x884C;&#x4E0E;&#x53CD;&#x9988;&#x95ED;&#x73AF;</h2>
<pre><code class="language-text">Plan &#x2192; &#x4EBA;&#x5BA1;&#x7F16;&#x6392; &#x252C;&#x2500; &#x8C03;&#x6574;&#x8303;&#x56F4;&#x6216;&#x4F9D;&#x8D56; &#x2192; &#x56DE; Plan &#x21BA;
                &#x2514;&#x2500; &#x786E;&#x8BA4; Feature &#x7248;&#x672C;
                     &#x2193;
Drive &#x53D1;&#x5E03;&#x5C31;&#x7EEA;&#x8282;&#x70B9; &#x2192; &#x5B50; Agent &#x6267;&#x884C;&#x5E76;&#x56DE;&#x4F20; &#x2192; &#x6821;&#x9A8C;&#x7ED3;&#x679C;&#x4E0E;&#x4EA7;&#x7269;
                                          &#x251C;&#x2500; &#x4E0B;&#x6E38;&#x5C31;&#x7EEA; &#x2192; &#x56DE; Drive &#x21BA;
                                          &#x251C;&#x2500; &#x53D7;&#x963B;&#x6216;&#x5931;&#x8D25; &#x2192; &#x8BB0;&#x5F55;&#x7F3A;&#x53E3;
                                          &#x2514;&#x2500; &#x8282;&#x70B9;&#x5168;&#x90E8;&#x5B8C;&#x6210; &#x2192; &#x4EBA;&#x9A8C;&#x6536; Feature
</code></pre>
<h3 id="&#x57DF;&#x5185;&#x534F;&#x4F5C;&#xFF1A;&#x7F16;&#x6392;&#x4E0E;&#x6267;&#x884C;&#x901A;&#x8FC7;&#x534F;&#x8BAE;&#x8854;&#x63A5;"><a href="#&#x57DF;&#x5185;&#x534F;&#x4F5C;&#xFF1A;&#x7F16;&#x6392;&#x4E0E;&#x6267;&#x884C;&#x901A;&#x8FC7;&#x534F;&#x8BAE;&#x8854;&#x63A5;"></a>&#x57DF;&#x5185;&#x534F;&#x4F5C;&#xFF1A;&#x7F16;&#x6392;&#x4E0E;&#x6267;&#x884C;&#x901A;&#x8FC7;&#x534F;&#x8BAE;&#x8854;&#x63A5;</h3>
<pre><code class="language-mermaid">flowchart LR
    S[&quot;Super Agent&#xFF1A;&#x6309;&#x56FE;&#x7F16;&#x6392;&quot;] &lt;--&gt;|&quot;&#x53D1;&#x5E03;&#x4EFB;&#x52A1; / &#x6D88;&#x8D39;&#x7ED3;&#x679C;&quot;| P[&quot;&#x4EFB;&#x52A1;&#x4E0E;&#x4EA4;&#x4ED8;&#x534F;&#x8BAE;&quot;]
    P &lt;--&gt;|&quot;&#x4E3B;&#x52A8;&#x9886;&#x5355; / &#x56DE;&#x4F20;&#x4EA4;&#x4ED8;&quot;| A[&quot;&#x5B50; Agent&#xFF1A;&#x81EA;&#x4E3B;&#x6267;&#x884C;&quot;]
</code></pre>
<p>&#x5B50; Agent &#x4E0D;&#x4E92;&#x76F8;&#x6D3E;&#x6D3B;&#x3002;Super &#x786E;&#x8BA4;&#x4E0A;&#x6E38;&#x4EA7;&#x7269;&#x53EF;&#x7528;&#x540E;&#xFF0C;&#x53EA;&#x653E;&#x884C;&#x4F9D;&#x8D56;&#x5B83;&#x7684;&#x4E0B;&#x6E38;&#x8282;&#x70B9;&#xFF1B;&#x65E0;&#x5173;&#x8282;&#x70B9;&#x4E0D;&#x5FC5;&#x7B49;&#x3002;</p>
<pre><code class="language-text">&#x9A8C;&#x6536;&#x53CD;&#x9988; / &#x8F93;&#x5165;&#x53D8;&#x5316;
  &#x251C;&#x2500; &#x6539;&#x8303;&#x56F4;&#x6216;&#x4F9D;&#x8D56; &#x2192; &#x56DE; Plan &#x786E;&#x8BA4;&#x65B0;&#x7248;&#x672C;
  &#x2514;&#x2500; &#x6539;&#x5B9E;&#x73B0; &#x2192; &#x53D7;&#x5F71;&#x54CD;&#x8282;&#x70B9;&#x4ECE;&#x5DF2;&#x6709;&#x63D0;&#x4EA4;&#x7EED;&#x505A; &#x2192; &#x8FFD;&#x52A0;&#x6267;&#x884C;&#x8BB0;&#x5F55; &#x2192; &#x5C40;&#x90E8;&#x590D;&#x9A8C;

&#x4EBA;&#x5DE5;&#x4FEE;&#x6B63;&#x3014;&#x6539;&#x4E86;&#x4EC0;&#x4E48;&#x3001;&#x4E3A;&#x4EC0;&#x4E48;&#x3015;&#xFF0B; &#x524D;&#x540E;&#x8BC1;&#x636E;
  &#x2192; &#x5019;&#x9009;&#x7B56;&#x7565; &#x2192; &#x4EBA;&#x5BA1; &#x2192; &#x65B0;&#x4EFB;&#x52A1;&#x9A8C;&#x8BC1; &#x2192; &#x66F4;&#x65B0; Harness &#x21BA;
</code></pre>
<p>&#x7EED;&#x505A;&#x8FFD;&#x52A0;&#x7684;&#x662F;&#x6267;&#x884C;&#xFF0C;&#x4E0D;&#x662F; Feature&#x3002;&#x7ECF;&#x9A8C;&#x6C89;&#x6DC0;&#x89C1;<a href="./material-first/Agent%20%E6%94%B9%E8%BF%9B%E5%B7%A5%E4%BD%9C%E7%A9%BA%E9%97%B4%EF%BC%9A%E4%BB%BB%E5%8A%A1%E4%BF%AE%E8%AE%A2%E4%B8%8E%E7%9F%A5%E8%AF%86%E6%BC%94%E8%BF%9B%E6%9C%BA%E5%88%B6.md">&#x4EFB;&#x52A1;&#x4FEE;&#x8BA2;&#x4E0E;&#x77E5;&#x8BC6;&#x6F14;&#x8FDB;&#x673A;&#x5236;</a>&#x3002;</p>
<h2 id="&#x8DE8;&#x57DF;&#x534F;&#x540C;&#xFF1A;FE &#x4E0E; BE &#x5404;&#x81EA;&#x7F16;&#x6392;"><a href="#&#x8DE8;&#x57DF;&#x534F;&#x540C;&#xFF1A;FE &#x4E0E; BE &#x5404;&#x81EA;&#x7F16;&#x6392;"></a>&#x8DE8;&#x57DF;&#x534F;&#x540C;&#xFF1A;FE &#x4E0E; BE &#x5404;&#x81EA;&#x7F16;&#x6392;</h2>
<pre><code class="language-mermaid">flowchart LR
    subgraph FE[&quot;FE&#xFF1A;&#x6309;&#x7528;&#x6237; Feature &#x7F16;&#x6392;&quot;]
        FS[&quot;FE Super Agent&quot;]
        FS --&gt; FB[&quot;BFF Agent&quot;]
        FS --&gt; FW[&quot;Website Agent&quot;]
        FS --&gt; FR[&quot;RN Agent&quot;]
    end

    subgraph BE[&quot;BE&#xFF1A;&#x6309;&#x670D;&#x52A1;&#x57DF;&#x7F16;&#x6392;&quot;]
        BS[&quot;BE Super Agent&quot;]
        BS --&gt; BA[&quot;&#x670D;&#x52A1;&#x57DF; A Agent&quot;]
        BS --&gt; BB[&quot;&#x670D;&#x52A1;&#x57DF; B Agent&quot;]
    end

    FS --&gt;|&quot;&#x4EA4;&#x4ED8;&#x534F;&#x8BAE;&#xFF1A;&#x67E5;&#x8BE2;&#x670D;&#x52A1;&#x80FD;&#x529B;&#x548C;&#x6240;&#x9700;&#x4EA4;&#x4ED8;&quot;| BS
    BS --&gt;|&quot;&#x4EA4;&#x4ED8;&#x534F;&#x8BAE;&#xFF1A;&#x8FD4;&#x56DE;&#x5C31;&#x7EEA;&#x72B6;&#x6001;&#x548C;&#x4EA7;&#x7269;&#x7248;&#x672C;&quot;| FS
</code></pre>
<p><strong>&#x4E24;&#x5957;&#x56FE;&#x3001;&#x4E24;&#x4E2A;&#x8C03;&#x5EA6;&#x8005;&#x3002;</strong> FE &#x6309;&#x7528;&#x6237;&#x7ED3;&#x679C;&#x62C6; Feature&#xFF0C;BE &#x6309;&#x670D;&#x52A1;&#x57DF;&#x7EC4;&#x7EC7;&#x4EA4;&#x4ED8;&#xFF1B;FE &#x4E0D;&#x6307;&#x6D3E; BE &#x5B50; Agent&#xFF0C;&#x4E5F;&#x4E0D;&#x590D;&#x5236; BE &#x5185;&#x90E8;&#x56FE;&#x3002;BFF &#x4ECD;&#x7531; FE &#x7F16;&#x6392;&#xFF0C;&#x548C;&#x771F;&#x6B63;&#x7684; BE &#x670D;&#x52A1;&#x57DF;&#x4E0D;&#x662F;&#x540C;&#x4E00;&#x4E2A;&#x8282;&#x70B9;&#x3002;</p>
<pre><code class="language-mermaid">flowchart TD
    D[&quot;FE Drive &#x68C0;&#x67E5; Feature &#x7684;&#x5019;&#x9009;&#x8282;&#x70B9;&quot;] --&gt; Q{&quot;&#x8282;&#x70B9;&#x6709; BE &#x5916;&#x90E8;&#x4F9D;&#x8D56;&#xFF1F;&quot;}
    Q --&gt;|&quot;&#x6CA1;&#x6709;&quot;| P[&quot;&#x672C;&#x57DF;&#x524D;&#x7F6E;&#x6EE1;&#x8DB3;&#x540E;&#xFF0C;&#x53D1;&#x5E03; FE &#x8282;&#x70B9;&#x4EFB;&#x52A1;&quot;]
    Q --&gt;|&quot;&#x6709;&#xFF1A;&#x670D;&#x52A1; / &#x80FD;&#x529B; / &#x6240;&#x9700;&#x4EA4;&#x4ED8;&quot;| C[&quot;&#x5411; BE Super Agent &#x67E5;&#x8BE2;&quot;]
    C --&gt; R{&quot;&#x6240;&#x9700;&#x4EA4;&#x4ED8;&#x5DF2;&#x5C31;&#x7EEA;&#x4E14;&#x53EF;&#x8BFB;&#x53D6;&#xFF1F;&quot;}
    R --&gt;|&quot;&#x662F;&quot;| V[&quot;&#x7ED1;&#x5B9A;&#x4EA7;&#x7269;&#x7248;&#x672C;&quot;]
    V --&gt; P
    R --&gt;|&quot;&#x5426;&quot;| W[&quot;&#x4EC5;&#x76F8;&#x5173;&#x8282;&#x70B9;&#x7B49;&#x5F85;&#xFF0C;&#x5176;&#x4ED6;&#x8282;&#x70B9;&#x7167;&#x5E38;&#x63A8;&#x8FDB;&quot;]
</code></pre>
<p>&#x5916;&#x90E8;&#x4F9D;&#x8D56;&#x5F15;&#x7528;&#x7684;&#x662F;<strong>&#x54EA;&#x9879;&#x670D;&#x52A1;&#x80FD;&#x529B;&#x3001;&#x9700;&#x8981;&#x5B83;&#x4EA4;&#x4EC0;&#x4E48;</strong>&#xFF0C;&#x4E0D;&#x662F; BE &#x7684;&#x4EFB;&#x52A1; ID&#x3002;&#x9700;&#x8981;&#x5951;&#x7EA6;&#x5C31;&#x67E5;&#x5951;&#x7EA6;&#x662F;&#x5426;&#x5C31;&#x7EEA;&#xFF0C;&#x9700;&#x8981;&#x8054;&#x8C03;&#x73AF;&#x5883;&#x5C31;&#x67E5;&#x73AF;&#x5883;&#x662F;&#x5426;&#x53EF;&#x7528;&#xFF1B;&#x4E0D;&#x7B49;&#x6574;&#x4E2A; BE &#x9700;&#x6C42;&#x5B8C;&#x6210;&#x3002;BE Super Agent &#x6C47;&#x603B;&#x672C;&#x57DF;&#x4EA4;&#x4ED8;&#x72B6;&#x6001;&#xFF0C;FE Drive &#x636E;&#x6B64;&#x91CD;&#x65B0;&#x68C0;&#x67E5;&#x672C;&#x57DF;&#x8282;&#x70B9;&#xFF0C;&#x4E0D;&#x7531; BE &#x76F4;&#x63A5;&#x5524;&#x8D77; FE &#x5B50; Agent&#x3002;</p>
<h2 id="&#x63A8;&#x8FDB;&#x793A;&#x4F8B;&#xFF1A;BR NFS E-Issuer PRD"><a href="#&#x63A8;&#x8FDB;&#x793A;&#x4F8B;&#xFF1A;BR NFS E-Issuer PRD"></a>&#x63A8;&#x8FDB;&#x793A;&#x4F8B;&#xFF1A;BR NFS E-Issuer PRD</h2>
<pre><code class="language-text">&#x4E1A;&#x52A1;&#x56FE;&#xFF08;&#x68C0;&#x9A8C; feature graph &#x751F;&#x6210;&#xFF09;&#xFF1A;&#x767B;&#x8BB0; &#x2500;&#x2500;&#x4EA7;&#x751F;&#x5F85;&#x5BA1;&#x8D44;&#x6599;&#x2500;&#x2500;&#x2192; &#x5BA1;&#x6838;&#xFF08;&#x5BA1;&#x6838;&#x9875;&#x4E0D;&#x5FC5;&#x7B49;&#x767B;&#x8BB0;&#x5F00;&#x53D1;&#x5B8C;&#xFF09;
&#x5F00;&#x53D1;&#x56FE;&#xFF08;&#x68C0;&#x9A8C; Agent &#x56FE;&#x751F;&#x6210;&#xFF09;&#xFF1A;&#x767B;&#x8BB0; BFF &#x2500;&#x2500;&#x63A5;&#x53E3;&#x5951;&#x7EA6;&#x2500;&#x2500;&#x2192; &#x767B;&#x8BB0; Website

&#x9996;&#x6B21;&#x4EA4;&#x4ED8;&#xFF08;&#x68C0;&#x9A8C; &#x4EFB;&#x52A1;&#x53D1;&#x5E03;&#x4E8E;&#x6D88;&#x8D39;&#xFF0C;&#x56DE;&#x4F20;&#x4E0E;&#x4EFB;&#x52A1;&#x8FDE;&#x7EED;&#x6027;&#xFF09;&#xFF1A;BFF &#x4EA4;&#x4ED8;&#x5951;&#x7EA6; v1 &#x2192; Super &#x786E;&#x8BA4;&#x53EF;&#x8BFB; &#x2192; &#x53D1;&#x5E03; Website
         &#x2192; Website &#x9886;&#x5230;&#x767B;&#x8BB0;&#x9875;&#x8303;&#x56F4;&#x3001;PRD &#x4F9D;&#x636E;&#x548C;&#x5951;&#x7EA6; v1 &#x2192; &#x63D0;&#x4EA4; A &#x2192; &#x4EBA;&#x9A8C;&#x6536;
&#x53D8;&#x66F4;&#x7EED;&#x505A;&#xFF08;&#x68C0;&#x9A8C;&#x5F02;&#x5E38;&#xFF09;&#xFF1A;&#x5951;&#x7EA6; v2 &#x53EA;&#x5F71;&#x54CD;&#x767B;&#x8BB0; Website &#x2192; &#x4ECE;&#x63D0;&#x4EA4; A &#x7EED;&#x505A; &#x2192; &#x5C40;&#x90E8;&#x590D;&#x9A8C;
</code></pre>
<p>&#x9996;&#x671F;&#x7528;&#x8FD9;&#x4E2A;&#x9700;&#x6C42;&#x4F8B;&#x5B50;&#x9A8C;&#x8BC1;&#x5168;&#x6D41;&#x7A0B;</p>
<h3 id="&#x6838;&#x5FC3;&#x73AF;&#x8282;"><a href="#&#x6838;&#x5FC3;&#x73AF;&#x8282;"></a>&#x6838;&#x5FC3;&#x73AF;&#x8282;</h3>
<ul>
<li>&#x662F;&#x5426;&#x57FA;&#x4E8E; prd &#x884D;&#x751F; &#x7684; spec &#x8FDB;&#x884C;&#x62C6;&#x5206;&#xFF1F;&#x7528;&#x65F6;&#x770B;</li>
<li>&#x6309;&#x7167; feature &#x8FDB;&#x884C;&#x5207;&#x5206;&#xFF08;feature &#x6700;&#x597D;&#x80FD;&#x591F;&#x72EC;&#x7ACB;&#x7684; review&#xFF0C;&#x800C;&#x4E0D;&#x662F;&#x628A;&#x539F;&#x672C;&#x4E00;&#x8D77;&#x7684;&#x529F;&#x80FD;&#x7ED9;&#x5207;&#x5272;&#x4E86;&#xFF09;</li>
<li>&#x5982;&#x679C;&#x4EFB;&#x52A1;&#x5DF2;&#x7ECF;&#x5728;&#x63A8;&#x8FDB;&#x4E2D;&#x4E86;&#xFF0C;&#x662F;&#x5426;&#x53EF;&#x4EE5;&#x6539;&#x5DF2;&#x7ECF;&#x89C4;&#x5212;&#x597D;&#x7684; feature graph&#xFF1F;</li>
<li>&#x5982;&#x679C;&#x67D0;&#x4E2A;&#x5DF2;&#x7ECF;&#x5B8C;&#x6210;&#x7684; feature &#x53C8;&#x88AB;&#x4FEE;&#x6539;&#x4E86;&#xFF0C;&#x90A3;&#x4F9D;&#x8D56;&#x8FD9;&#x4E2A; feature &#x5F00;&#x53D1;&#x51FA;&#x7684;&#x4EFB;&#x52A1;&#x662F;&#x5426;&#x4E5F;&#x9700;&#x8981;&#x6539;&#xFF1F;</li>
</ul>
<h2 id="&#x843D;&#x5730;&#x8865;&#x5145;&#xFF1A;&#x7248;&#x672C;&#x3001;&#x4EA4;&#x4ED8;&#x94FE;&#x4E0E; Worker &#x534F;&#x8BAE;"><a href="#&#x843D;&#x5730;&#x8865;&#x5145;&#xFF1A;&#x7248;&#x672C;&#x3001;&#x4EA4;&#x4ED8;&#x94FE;&#x4E0E; Worker &#x534F;&#x8BAE;"></a>&#x843D;&#x5730;&#x8865;&#x5145;&#xFF1A;&#x7248;&#x672C;&#x3001;&#x4EA4;&#x4ED8;&#x94FE;&#x4E0E; Worker &#x534F;&#x8BAE;</h2>
<h3 id="&#x4E24;&#x4EFD;&#x89C4;&#x5212;&#x6570;&#x636E;&#xFF0C;&#x6267;&#x884C;&#x8BB0;&#x5F55;&#x5355;&#x72EC;&#x8FFD;&#x52A0;"><a href="#&#x4E24;&#x4EFD;&#x89C4;&#x5212;&#x6570;&#x636E;&#xFF0C;&#x6267;&#x884C;&#x8BB0;&#x5F55;&#x5355;&#x72EC;&#x8FFD;&#x52A0;"></a>&#x4E24;&#x4EFD;&#x89C4;&#x5212;&#x6570;&#x636E;&#xFF0C;&#x6267;&#x884C;&#x8BB0;&#x5F55;&#x5355;&#x72EC;&#x8FFD;&#x52A0;</h3>
<pre><code class="language-text">task-state.json             &#x5F53;&#x524D;&#x5168;&#x56FE; revision&#x3001;&#x6BCF;&#x7247; featureRevisions&#x3001;&#x5BF9;&#x8BDD;&#x548C;&#x53CD;&#x9988;
  &#x2514;&#x2500; plans/&lt;revision&gt;.json  &#x8BE5;&#x7248;&#x5168;&#x56FE;&#xFF1A;features / pages / nodes / edges
       &#x2514;&#x2500; &#x6309; featureId + &#x5C40;&#x90E8;&#x7248;&#x672C;&#x67E5; features/&lt;id&gt;/execution-&lt;revision&gt;.json
                              &#x6D3E;&#x53D1;&#x5C1D;&#x8BD5;&#x3001;&#x57FA;&#x7EBF;&#x5F15;&#x7528;&#x3001;&#x72B6;&#x6001;&#x3001;&#x56DE;&#x6267;&#x4E0E;&#x9A8C;&#x8BC1;&#x7ED3;&#x679C;
</code></pre>
<p>Plan &#x7248;&#x672C;&#x53D1;&#x5E03;&#x540E;&#x4E0D;&#x8986;&#x76D6;&#x3002;&#x4E00;&#x6B21;&#x4EBA;&#x5DE5;&#x53CD;&#x9988;&#x5728;&#x72B6;&#x6001;&#x7D22;&#x5F15;&#x91CC;&#x8BB0;&#x5F55; <code>turn</code>&#x3001;<code>fromRevision &#x2192; toRevision</code>&#x3001;&#x53D8;&#x66F4;&#x7684; Feature&#xFF1B;&#x672A;&#x53D8;&#x7684;&#x7247;&#x7EE7;&#x7EED;&#x5F15;&#x7528;&#x539F;&#x5C40;&#x90E8;&#x7248;&#x672C;&#x3002;&#x6267;&#x884C;&#x8BB0;&#x5F55;&#x5F15;&#x7528;&#x6D3E;&#x53D1;&#x65F6;&#x7684; <code>planRevision</code> &#x548C;&#x8282;&#x70B9;&#xFF0C;&#x4E0D;&#x62F7;&#x8D1D;&#x5730;&#x56FE;&#x3002;&#x8FD9;&#x6837;&#xFF0C;&#x9875;&#x9762;&#x53EF;&#x4EE5;&#x663E;&#x793A;&#x6700;&#x65B0;&#x7248;&#xFF0C;&#x590D;&#x76D8;&#x4ECD;&#x80FD;&#x5BF9;&#x7167;&#x53CD;&#x9988;&#x3001;&#x8BA1;&#x5212;&#x5DEE;&#x5F02;&#x4E0E;&#x5F53;&#x65F6;&#x7684;&#x4EA4;&#x4ED8;&#x3002;</p>
<p>Feature &#x7684; <code>goal</code> &#x662F;&#x6458;&#x8981;&#xFF0C;<code>acceptance</code> &#x662F;&#x9A8C;&#x6536;&#x8981;&#x6C42;&#xFF0C;<code>evidence.section</code> &#x6307;&#x56DE; PRD &#x539F;&#x6587;&#x5C0F;&#x8282;&#xFF1B;<code>quote</code> &#x53EF;&#x8865;&#x5145;&#x8BE5;&#x5C0F;&#x8282;&#x5BF9;&#x672C;&#x7247;&#x7684;&#x7EA6;&#x675F;&#x3002;Figma &#x9875;&#x9762;&#x662F;&#x8BBE;&#x8BA1;&#x53C2;&#x8003;&#xFF0C;&#x4E0D;&#x66FF;&#x4EE3; PRD&#x3002;&#x53D1;&#x5E03;&#x89C4;&#x5212;&#x4E0E;&#x53D1;&#x8D77;&#x96C6;&#x6210;&#x65F6;&#xFF0C;&#x7528;&#x5404;&#x7247;&#x8BC1;&#x636E;&#x5C0F;&#x8282;&#x7684;&#x5E76;&#x96C6;&#x6838;&#x5BF9;&#x4ECE; PRD &#x8BC6;&#x522B;&#x7684;&#x9700;&#x6C42;&#x5C0F;&#x8282;&#xFF1B;&#x8FD9;&#x9879;&#x7ED3;&#x6784;&#x6821;&#x9A8C;&#x4E0D;&#x66FF;&#x4EE3;&#x9700;&#x6C42;&#x8BC4;&#x5BA1;&#x3002;</p>
<h3 id="&#x4E1A;&#x52A1;&#x5173;&#x7CFB;&#x3001;&#x5F00;&#x53D1;&#x4F9D;&#x8D56;&#x3001;&#x4FEE;&#x6B63;&#x57FA;&#x7EBF;"><a href="#&#x4E1A;&#x52A1;&#x5173;&#x7CFB;&#x3001;&#x5F00;&#x53D1;&#x4F9D;&#x8D56;&#x3001;&#x4FEE;&#x6B63;&#x57FA;&#x7EBF;"></a>&#x4E1A;&#x52A1;&#x5173;&#x7CFB;&#x3001;&#x5F00;&#x53D1;&#x4F9D;&#x8D56;&#x3001;&#x4FEE;&#x6B63;&#x57FA;&#x7EBF;</h3>
<table>
<thead>
<tr>
<th>&#x5173;&#x7CFB;</th>
<th>&#x8868;&#x8FBE;&#x4EC0;&#x4E48;</th>
<th>&#x4F55;&#x65F6;&#x7B49;&#x5F85;</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>businessUpstreams</code></td>
<td>Feature &#x4E4B;&#x95F4;&#x7684;&#x4E1A;&#x52A1;&#x6570;&#x636E;&#x6D41;</td>
<td>&#x72EC;&#x7ACB;&#x5F00;&#x53D1;&#x4E0D;&#x7B49;&#x5F85;&#xFF1B;&#x96C6;&#x6210;&#x6309;&#x5176;&#x6392;&#x5E8F;</td>
</tr>
<tr>
<td><code>edges</code></td>
<td>&#x540C;&#x4E00; Feature &#x5185;&#xFF0C;&#x54EA;&#x4E2A;&#x8282;&#x70B9;&#x9700;&#x8981;&#x54EA;&#x9879;&#x5177;&#x540D;&#x4EA4;&#x4ED8;&#x7269;</td>
<td>&#x4E0B;&#x6E38;&#x6D3E;&#x53D1;&#x524D;&#x7B49;&#x5F85;&#x7EA6;&#x5B9A;&#x4EA7;&#x7269;</td>
</tr>
<tr>
<td><code>previousFeatureId</code></td>
<td>Patch &#x7684;&#x76F4;&#x63A5;&#x524D;&#x9A71;</td>
<td>&#x5DF2;&#x786E;&#x8BA4;&#x7684; Patch &#x7B49;&#x524D;&#x9A71;&#x6210;&#x529F;&#x540E;&#x81EA;&#x52A8;&#x6D3E;&#x53D1;</td>
</tr>
</tbody>
</table>
<pre><code class="language-text">&#x6267;&#x884C;&#x987A;&#x5E8F;&#xFF1A;&#x539F; Feature A &#x2192; Patch 1 &#x2192; Patch 2
&#x524D;&#x9A71;&#x5F15;&#x7528;&#xFF1A;              Patch 1 &#x2192; A&#xFF1B;Patch 2 &#x2192; Patch 1
</code></pre>
<p>&#x4E0A;&#x56FE;&#x8868;&#x793A;&#x540C;&#x4E00;&#x6761;&#x4EA4;&#x4ED8;&#x94FE;&#xFF1A;Patch 2 &#x4EE5; Patch 1 &#x4E3A;&#x76F4;&#x63A5;&#x524D;&#x9A71;&#xFF0C;&#x4E0D;&#x4EE5;&#x6570;&#x7EC4;&#x987A;&#x5E8F;&#x63A8;&#x65AD;&#xFF0C;&#x4E5F;&#x4E0D;&#x56DE;&#x6307; A&#x3002;&#x672A;&#x5F00;&#x59CB;&#x7684; Feature &#x53EF;&#x4EE5;&#x539F;&#x4F4D;&#x4FEE;&#x8BA2;&#xFF1B;&#x5DF2;&#x6279;&#x51C6;&#x7684;&#x4E0D;&#x8986;&#x76D6;&#xFF0C;&#x540E;&#x7EED;&#x9700;&#x6C42;&#x53D8;&#x66F4;&#x53EA;&#x8FFD;&#x52A0;&#x5230;&#x94FE;&#x5C3E;&#x3002;&#x5931;&#x8D25;&#x91CD;&#x8BD5;&#x4ECD;&#x662F;&#x540C;&#x4E00; Feature &#x7684;&#x65B0;&#x6267;&#x884C;&#x5C1D;&#x8BD5;&#xFF0C;&#x4E0D;&#x662F;&#x65B0; Patch&#x3002;Worker &#x4ECE;&#x94FE;&#x4E0A;&#x6700;&#x8FD1;&#x4E00;&#x6B21;&#x8BE5; Agent &#x7684;&#x6210;&#x529F;&#x4EA4;&#x4ED8;&#x53D6;&#x5F97;&#x5206;&#x652F;&#x548C;&#x63D0;&#x4EA4;&#xFF0C;Patch &#x56DE;&#x6267;&#x5E26; <code>commit</code> &#x548C;&#x5B9E;&#x73B0;&#x6240;&#x7528;&#x7684; <code>baseCommit</code>&#x3002;</p>
<h3 id="&#x4E00;&#x6B21;&#x4EA4;&#x4ED8;&#x5982;&#x4F55;&#x8FC7;&#x534F;&#x8BAE;"><a href="#&#x4E00;&#x6B21;&#x4EA4;&#x4ED8;&#x5982;&#x4F55;&#x8FC7;&#x534F;&#x8BAE;"></a>&#x4E00;&#x6B21;&#x4EA4;&#x4ED8;&#x5982;&#x4F55;&#x8FC7;&#x534F;&#x8BAE;</h3>
<table>
<thead>
<tr>
<th>&#x52A8;&#x4F5C;</th>
<th>&#x4F20;&#x4EC0;&#x4E48;</th>
</tr>
</thead>
<tbody>
<tr>
<td>Main &#x53D1;&#x5E03;</td>
<td>&#x4EBA;&#x5DE5;&#x786E;&#x8BA4; Feature &#x548C;&#x5F53;&#x524D;&#x89C4;&#x5212;&#x7248;&#x672C;&#xFF1B;Drive &#x4ECE;&#x4E24;&#x4EFD;&#x89C4;&#x5212;&#x6570;&#x636E;&#x548C;&#x6267;&#x884C;&#x72B6;&#x6001;&#x627E;&#x5C31;&#x7EEA;&#x8282;&#x70B9;&#xFF0C;&#x6309; Agent &#x7C7B;&#x578B;&#x53D1;&#x5E03;&#x3002;</td>
</tr>
<tr>
<td>Worker &#x9886;&#x53D6;</td>
<td><code>POST /job/consume</code>&#xFF0C;&#x4E3B;&#x9898;&#x5BC6;&#x94A5; + <code>{&quot;topic&quot;:&quot;bff&quot;}</code>&#xFF1B;&#x8FD4;&#x56DE; <code>{ job: { input: { taskId, executionId }, authorization } }</code>&#xFF0C;&#x65E0;&#x4EFB;&#x52A1;&#x5219; <code>job: null</code>&#x3002;</td>
</tr>
<tr>
<td>Worker &#x8BFB;&#x53D6;</td>
<td>&#x7528;&#x672C;&#x6B21; <code>authorization</code> &#x8C03; <code>GET /executions/:executionId/context</code>&#x3002;&#x8FD4;&#x56DE;&#x5168;&#x56FE;&#x7D22;&#x5F15;&#x3001;&#x5F53;&#x524D;&#x4F4D;&#x7F6E;&#x3001;Feature &#x9A8C;&#x6536;&#x6761;&#x4EF6;&#x3001;&#x672C;&#x8282;&#x70B9;&#x76EE;&#x6807;&#x548C;&#x76F4;&#x63A5;&#x4F9D;&#x8D56;&#xFF1B;&#x7528; <code>GET /executions/:executionId/resources/:resourceId</code> &#x6309;&#x9700;&#x8BFB; <code>subagent.md</code>&#x3001;&#x56DE;&#x6267; Schema&#x3001;PRD &#x539F;&#x6587;&#x548C;&#x4EA4;&#x4ED8;&#x7269;&#x3002;</td>
</tr>
<tr>
<td>Worker &#x56DE;&#x4F20;</td>
<td><code>POST /job_result/produce</code>&#xFF0C;&#x643A;&#x540C;&#x4E00;&#x6267;&#x884C;&#x6388;&#x6743;&#x53CA; <code>{ executionId, agentId, status, result, branch?, commit?, baseCommit?, artifacts? }</code>&#x3002;&#x6210;&#x529F;&#x5FC5;&#x987B;&#x63D0;&#x4EA4;&#x771F;&#x5B9E;&#x5206;&#x652F;&#x540D;&#xFF0C;&#x5F00;&#x53D1;&#x8FB9;&#x4E0A;&#x7684;&#x5177;&#x540D;&#x4EA4;&#x4ED8;&#x7269;&#x5FC5;&#x987B;&#x9F50;&#x5168;&#x3002;</td>
</tr>
</tbody>
</table>
<p>&#x63A5;&#x53E3;&#x5747;&#x5728; <code>/api/super-agent</code> &#x4E0B;&#x3002;<code>taskId</code> &#x5B9A;&#x4F4D;&#x6574;&#x5355;&#xFF0C;<code>executionId</code> &#x5B9A;&#x4F4D;&#x67D0;&#x4E2A;&#x8282;&#x70B9;&#x7684;&#x4E00;&#x6B21;&#x5C1D;&#x8BD5;&#xFF0C;&#x4E0D;&#x80FD;&#x7528;&#x6574;&#x5355; ID &#x63A5;&#x6536;&#x6216;&#x8986;&#x76D6;&#x56DE;&#x6267;&#x3002;Worker &#x4E0D;&#x6302;&#x8F7D; Main &#x7684;&#x5DE5;&#x4F5C;&#x533A;&#xFF0C;&#x4E5F;&#x4E0D;&#x76F4;&#x63A5;&#x5199;&#x6587;&#x4EF6;&#xFF1B;&#x5BBF;&#x4E3B;&#x5C06;&#x56DE;&#x6267;&#x548C;&#x6821;&#x9A8C;&#x540E;&#x7684;&#x72B6;&#x6001;&#x5199;&#x5165;&#x6267;&#x884C;&#x8BB0;&#x5F55;&#x3002;&#x6709;&#x5B8C;&#x6210;&#x56DE;&#x6267;&#x4E0D;&#x7B49;&#x4E8E;&#x4EBA;&#x5DE5;&#x9A8C;&#x6536;&#x901A;&#x8FC7;&#x3002;&#x5F53;&#x524D;&#x53D1;&#x5E03;&#x4E0E;&#x6388;&#x6743;&#x5728;&#x5355;&#x5B9E;&#x4F8B;&#x5185;&#x5B58;&#x4E2D;&#xFF0C;&#x6587;&#x4EF6;&#x4FDD;&#x7559;&#x6267;&#x884C;&#x4E8B;&#x5B9E;&#xFF0C;&#x4E0D;&#x5145;&#x5F53;&#x6301;&#x4E45;&#x961F;&#x5217;&#x3002;</p>
<p>&#x6240;&#x6709;&#x5F53;&#x524D;&#x7247;&#x4EA4;&#x4ED8;&#x6210;&#x529F;&#x540E;&#xFF0C;&#x7531;&#x4EBA;&#x53D1;&#x8D77;&#x5408;&#x5E76;&#x3002;&#x96C6;&#x6210; Worker &#x8BA2;&#x9605; <code>merge</code>&#xFF0C;&#x590D;&#x7528;&#x9886;&#x5355;&#x3001;&#x8BFB;&#x53D6;&#x3001;&#x56DE;&#x4F20;&#x534F;&#x8BAE;&#xFF0C;&#x6309;&#x4E1A;&#x52A1; DAG &#x4E0E; Patch &#x94FE;&#x7684;&#x5408;&#x5E76;&#x5C42;&#x6B21;&#x8BFB;&#x53D6;&#x5404;&#x7247;&#x4EA4;&#x4ED8;&#x3002;&#x5B83;&#x5728;&#x5019;&#x9009;&#x5206;&#x652F;&#x5408;&#x5E76;&#x5E76;&#x56DE;&#x4F20; <code>merge-receipt.json</code>&#xFF1B;&#x5BBF;&#x4E3B;&#x68C0;&#x67E5; Feature / &#x7248;&#x672C;&#x3001;&#x987A;&#x5E8F;&#x53CA;&#x540C;&#x4ED3;&#x63D0;&#x4EA4;&#x8854;&#x63A5;&#xFF0C;&#x5199;&#x5165; <code>integration-&lt;revision&gt;.json</code>&#x3002;&#x5408;&#x5E76;&#x5B8C;&#x6210;&#x540E;&#x518D;&#x505A;&#x7EC4;&#x5408;&#x9A8C;&#x6536;&#xFF1B;&#x96C6;&#x6210; Worker &#x4E0D;&#x81EA;&#x884C;&#x6539;&#x53D8;&#x4E1A;&#x52A1;&#x8981;&#x6C42;&#x3002;</p>
`,E=[{level:1,title:"从固定流程到任务驱动：Main Agent 的 Feature 编排设计",children:[{level:2,title:"从单点任务固定阶段阻塞式推进到多点持续交付",children:[]},{level:2,title:"核心数据结构：一份 Plan，两张图",children:[]},{level:2,title:"子 Agent：怎么领、看到什么、交回什么",children:[]},{level:2,title:"执行与反馈闭环",children:[{level:3,title:"域内协作：编排与执行通过协议衔接",children:[]}]},{level:2,title:"跨域协同：FE 与 BE 各自编排",children:[]},{level:2,title:"推进示例：BR NFS E-Issuer PRD",children:[{level:3,title:"核心环节",children:[]}]},{level:2,title:"落地补充：版本、交付链与 Worker 协议",children:[{level:3,title:"两份规划数据，执行记录单独追加",children:[]},{level:3,title:"业务关系、开发依赖、修正基线",children:[]},{level:3,title:"一次交付如何过协议",children:[]}]}]}];export{x as attributes,F as html,E as nestedHeaders};
