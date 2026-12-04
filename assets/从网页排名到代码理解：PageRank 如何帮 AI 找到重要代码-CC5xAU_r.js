const x={},F=`<!-- 写作锚点
读者收获：知道 PageRank 在解决什么排序问题，能用四个页面解释其分数传播原理，并分清关系重要性与内容正确性、任务相关性。
核心判断：PageRank 将“谁推荐了谁”变成分数传播规则，用迭代求出稳定分布；链接数量相同，来源不同，所得分数也可能不同。
如何推进：开场交代定义和网页排序问题，并带出代码上下文选择的悬念；以四页面图推导分数分摊、迭代与随机跳转，说明局限后，用四文件退款例子回应悬念并对应 Aider。
-->
<h1 id="&#x4ECE;&#x7F51;&#x9875;&#x6392;&#x540D;&#x5230;&#x4EE3;&#x7801;&#x7406;&#x89E3;&#xFF1A;PageRank &#x5982;&#x4F55;&#x5E2E; AI &#x627E;&#x5230;&#x91CD;&#x8981;&#x4EE3;&#x7801;"><a href="#&#x4ECE;&#x7F51;&#x9875;&#x6392;&#x540D;&#x5230;&#x4EE3;&#x7801;&#x7406;&#x89E3;&#xFF1A;PageRank &#x5982;&#x4F55;&#x5E2E; AI &#x627E;&#x5230;&#x91CD;&#x8981;&#x4EE3;&#x7801;"></a>&#x4ECE;&#x7F51;&#x9875;&#x6392;&#x540D;&#x5230;&#x4EE3;&#x7801;&#x7406;&#x89E3;&#xFF1A;PageRank &#x5982;&#x4F55;&#x5E2E; AI &#x627E;&#x5230;&#x91CD;&#x8981;&#x4EE3;&#x7801;</h1>
<p>PageRank &#x662F;&#x4E00;&#x79CD;<strong>&#x6839;&#x636E;&#x94FE;&#x63A5;&#x5173;&#x7CFB;&#xFF0C;&#x7ED9;&#x8282;&#x70B9;&#x8BA1;&#x7B97;&#x91CD;&#x8981;&#x6027;&#x5206;&#x6570;&#x7684;&#x6392;&#x5E8F;&#x7B97;&#x6CD5;</strong>&#xFF0C;&#x6700;&#x521D;&#x7528;&#x4E8E;&#x7F51;&#x9875;&#x6392;&#x5E8F;&#x3002;</p>
<p>&#x641C;&#x7D22;&#x4E00;&#x4E2A;&#x95EE;&#x9898;&#xFF0C;&#x4F1A;&#x627E;&#x5230;&#x5F88;&#x591A;&#x5305;&#x542B;&#x5173;&#x952E;&#x8BCD;&#x7684;&#x9875;&#x9762;&#xFF0C;&#x4F46;&#x627E;&#x5230;&#x5019;&#x9009;&#x4E4B;&#x540E;&#xFF0C;&#x8FD8;&#x5F97;&#x51B3;&#x5B9A;&#x5148;&#x770B;&#x8C01;&#x3002;PageRank &#x501F;&#x52A9;&#x7F51;&#x9875;&#x4E4B;&#x95F4;&#x7684;&#x94FE;&#x63A5;&#xFF0C;&#x4E3A;&#x6392;&#x5E8F;&#x8865;&#x5145;&#x4E00;&#x79CD;&#x4F9D;&#x636E;&#x3002;</p>
<p>&#x5982;&#x679C;&#x628A;&#x94FE;&#x63A5;&#x6682;&#x65F6;&#x5F53;&#x6210;&#x63A8;&#x8350;&#xFF0C;&#x6700;&#x76F4;&#x63A5;&#x7684;&#x529E;&#x6CD5;&#x5C31;&#x662F;&#x6570;&#x7968;&#x3002;&#x4F46;&#x540C;&#x6837;&#x6536;&#x5230;&#x4E00;&#x7968;&#xFF0C;&#x5206;&#x91CF;&#x5C31;&#x5E94;&#x8BE5;&#x76F8;&#x540C;&#x5417;&#xFF1F;</p>
<p>AI &#x7F16;&#x7A0B;&#x5DE5;&#x5177; Aider &#x4E5F;&#x501F;&#x52A9;&#x5B83;&#x9009;&#x62E9;&#x4EE3;&#x7801;&#x4E0A;&#x4E0B;&#x6587;&#x3002;&#x4ED3;&#x5E93;&#x653E;&#x4E0D;&#x8FDB;&#x4E0A;&#x4E0B;&#x6587;&#x65F6;&#xFF0C;<strong>&#x4E00;&#x4E2A;&#x53EA;&#x88AB;&#x5F15;&#x7528;&#x4E00;&#x6B21;&#x7684;&#x6587;&#x4EF6;&#xFF0C;&#x4E3A;&#x4EC0;&#x4E48;&#x53EF;&#x80FD;&#x6BD4;&#x88AB;&#x5F15;&#x7528;&#x4E24;&#x6B21;&#x7684;&#x6587;&#x4EF6;&#x66F4;&#x503C;&#x5F97;&#x5148;&#x7ED9;&#x6A21;&#x578B;&#x770B;&#xFF1F;</strong></p>
<h2 id="&#x4E00;&#x3001;&#x53EA;&#x6570;&#x63A8;&#x8350;&#x7968;&#xFF0C;&#x6F0F;&#x6389;&#x4E86;&#x4EC0;&#x4E48;&#xFF1F;"><a href="#&#x4E00;&#x3001;&#x53EA;&#x6570;&#x63A8;&#x8350;&#x7968;&#xFF0C;&#x6F0F;&#x6389;&#x4E86;&#x4EC0;&#x4E48;&#xFF1F;"></a>&#x4E00;&#x3001;&#x53EA;&#x6570;&#x63A8;&#x8350;&#x7968;&#xFF0C;&#x6F0F;&#x6389;&#x4E86;&#x4EC0;&#x4E48;&#xFF1F;</h2>
<p>&#x5047;&#x8BBE;&#x53EA;&#x6709;&#x56DB;&#x4E2A;&#x9875;&#x9762;&#xFF0C;&#x7BAD;&#x5934;&#x8868;&#x793A;&#x201C;&#x8FD9;&#x4E2A;&#x9875;&#x9762;&#x94FE;&#x63A5;&#x5230;&#x4E86;&#x8C01;&#x201D;&#x3002;&#x6682;&#x65F6;&#x628A;&#x94FE;&#x63A5;&#x7406;&#x89E3;&#x4E3A;&#x63A8;&#x8350;&#xFF1A;</p>
<pre><code class="language-text">A &#x2192; B&#x3001;C
B &#x2192; C
C &#x2192; D
D &#x2192; C
</code></pre>
<p>&#x6570;&#x4E00;&#x4E0B;&#x5165;&#x94FE;&#xFF1A;</p>
<pre><code class="language-text">A&#xFF1A;0 &#x7968;
B&#xFF1A;1 &#x7968;&#xFF0C;&#x6765;&#x81EA; A
C&#xFF1A;3 &#x7968;&#xFF0C;&#x6765;&#x81EA; A&#x3001;B&#x3001;D
D&#xFF1A;1 &#x7968;&#xFF0C;&#x6765;&#x81EA; C
</code></pre>
<p>C &#x6392;&#x7B2C;&#x4E00;&#xFF0C;B &#x548C; D &#x5E76;&#x5217;&#x3002;</p>
<p>&#x4F46; D &#x6536;&#x5230;&#x7684;&#x662F; C &#x7684;&#x63A8;&#x8350;&#x3002;C &#x53C8;&#x88AB;&#x5176;&#x4ED6;&#x4E09;&#x4E2A;&#x9875;&#x9762;&#x94FE;&#x63A5;&#x3002;&#x76F8;&#x6BD4;&#x53EA;&#x6536;&#x5230; A &#x63A8;&#x8350;&#x7684; B&#xFF0C;D &#x7684;&#x5206;&#x91CF;&#x662F;&#x5426;&#x5E94;&#x8BE5;&#x4E0D;&#x540C;&#xFF1F;</p>
<h2 id="&#x4E8C;&#x3001;&#x8BA9;&#x6BCF;&#x4E2A;&#x9875;&#x9762;&#x5206;&#x914D;&#x81EA;&#x5DF1;&#x7684;&#x5206;&#x6570;"><a href="#&#x4E8C;&#x3001;&#x8BA9;&#x6BCF;&#x4E2A;&#x9875;&#x9762;&#x5206;&#x914D;&#x81EA;&#x5DF1;&#x7684;&#x5206;&#x6570;"></a>&#x4E8C;&#x3001;&#x8BA9;&#x6BCF;&#x4E2A;&#x9875;&#x9762;&#x5206;&#x914D;&#x81EA;&#x5DF1;&#x7684;&#x5206;&#x6570;</h2>
<p>&#x53EF;&#x4EE5;&#x7EA6;&#x5B9A;&#xFF1A;&#x4E00;&#x4E2A;&#x9875;&#x9762;&#x6709;&#x591A;&#x5C11;&#x5206;&#xFF0C;&#x5C31;&#x628A;&#x591A;&#x5C11;&#x5206;&#x5206;&#x7ED9;&#x5B83;&#x94FE;&#x63A5;&#x7684;&#x9875;&#x9762;&#x3002;&#x5982;&#x679C;&#x94FE;&#x63A5;&#x4E86;&#x591A;&#x4E2A;&#x9875;&#x9762;&#xFF0C;&#x5C31;&#x5E73;&#x5747;&#x5206;&#x3002;</p>
<p>&#x8FD9;&#x6837;&#x4E0D;&#x4F1A;&#x56E0;&#x4E3A;&#x67D0;&#x4E2A;&#x9875;&#x9762;&#x591A;&#x8D34;&#x4E00;&#x767E;&#x6761;&#x94FE;&#x63A5;&#xFF0C;&#x5C31;&#x51ED;&#x7A7A;&#x5236;&#x9020;&#x4E00;&#x767E;&#x5206;&#x3002;</p>
<p>&#x95EE;&#x9898;&#x662F;&#xFF0C;C &#x7684;&#x5206;&#x6570;&#x4F9D;&#x8D56; D&#xFF0C;D &#x7684;&#x5206;&#x6570;&#x53C8;&#x4F9D;&#x8D56; C&#xFF0C;&#x5148;&#x7B97;&#x8C01;&#xFF1F;</p>
<p>&#x5148;&#x4E0D;&#x731C;&#x8C01;&#x91CD;&#x8981;&#x3002;&#x603B;&#x5171;&#x7ED9; 100 &#x5206;&#xFF0C;&#x6BCF;&#x4E2A;&#x9875;&#x9762;&#x4ECE; 25 &#x5206;&#x5F00;&#x59CB;&#xFF0C;&#x7528;&#x4E0A;&#x4E00;&#x8F6E;&#x7684;&#x5206;&#x6570;&#x7EDF;&#x4E00;&#x8BA1;&#x7B97;&#x4E0B;&#x4E00;&#x8F6E;&#xFF1A;</p>
<pre><code class="language-text">A &#x6709; 25 &#x5206;
    &#x2192; &#x7ED9; B 12.5 &#x5206;
    &#x2192; &#x7ED9; C 12.5 &#x5206;

B &#x6709; 25 &#x5206; &#x2192; &#x5168;&#x7ED9; C
C &#x6709; 25 &#x5206; &#x2192; &#x5168;&#x7ED9; D
D &#x6709; 25 &#x5206; &#x2192; &#x5168;&#x7ED9; C
</code></pre>
<p>&#x7B2C;&#x4E00;&#x8F6E;&#x7ED3;&#x675F;&#xFF1A;</p>
<pre><code class="language-text">A = 0
B = 12.5
C = 12.5 + 25 + 25 = 62.5
D = 25
</code></pre>
<p>&#x6BCF;&#x4E00;&#x8F6E;&#x90FD;&#x91CD;&#x65B0;&#x5206;&#x914D;&#x8FD9; 100 &#x5206;&#xFF0C;&#x4E0D;&#x628A;&#x65B0;&#x5206;&#x6570;&#x7D2F;&#x52A0;&#x5230;&#x65E7;&#x5206;&#x6570;&#x4E0A;&#x3002;</p>
<p>&#x7B2C;&#x4E00;&#x8F6E;&#x53EA;&#x662F;&#x8D77;&#x70B9;&#x3002;C &#x73B0;&#x5728;&#x6709; 62.5 &#x5206;&#xFF0C;&#x4E0B;&#x4E00;&#x8F6E;&#x7ED9; D &#x7684;&#x5206;&#x6570;&#x81EA;&#x7136;&#x4E5F;&#x4F1A;&#x53D8;&#x5316;&#x3002;</p>
<h2 id="&#x4E09;&#x3001;&#x53EA;&#x6CBF;&#x94FE;&#x63A5;&#x4F20;&#x5206;&#xFF0C;&#x4F1A;&#x5361;&#x5728;&#x54EA;&#x91CC;&#xFF1F;"><a href="#&#x4E09;&#x3001;&#x53EA;&#x6CBF;&#x94FE;&#x63A5;&#x4F20;&#x5206;&#xFF0C;&#x4F1A;&#x5361;&#x5728;&#x54EA;&#x91CC;&#xFF1F;"></a>&#x4E09;&#x3001;&#x53EA;&#x6CBF;&#x94FE;&#x63A5;&#x4F20;&#x5206;&#xFF0C;&#x4F1A;&#x5361;&#x5728;&#x54EA;&#x91CC;&#xFF1F;</h2>
<p>&#x7EE7;&#x7EED;&#x6309;&#x540C;&#x4E00;&#x89C4;&#x5219;&#x8BA1;&#x7B97;&#xFF1A;</p>
<table>
<thead>
<tr>
<th>&#x8F6E;&#x6B21;</th>
<th>A</th>
<th>B</th>
<th>C</th>
<th>D</th>
</tr>
</thead>
<tbody>
<tr>
<td>&#x521D;&#x59CB;</td>
<td>25</td>
<td>25</td>
<td>25</td>
<td>25</td>
</tr>
<tr>
<td>&#x7B2C;&#x4E00;&#x8F6E;</td>
<td>0</td>
<td>12.5</td>
<td>62.5</td>
<td>25</td>
</tr>
<tr>
<td>&#x7B2C;&#x4E8C;&#x8F6E;</td>
<td>0</td>
<td>0</td>
<td>37.5</td>
<td>62.5</td>
</tr>
<tr>
<td>&#x7B2C;&#x4E09;&#x8F6E;</td>
<td>0</td>
<td>0</td>
<td>62.5</td>
<td>37.5</td>
</tr>
</tbody>
</table>
<p>&#x5230;&#x7B2C;&#x4E8C;&#x8F6E;&#x4EE5;&#x540E;&#xFF0C;&#x5206;&#x6570;&#x5168;&#x8FDB;&#x4E86; C&#x3001;D&#x3002;&#x5B83;&#x4EEC;&#x53EA;&#x94FE;&#x63A5;&#x5F7C;&#x6B64;&#xFF0C;&#x5206;&#x6570;&#x5C31;&#x5728;&#x4E24;&#x8005;&#x4E4B;&#x95F4;&#x6765;&#x56DE;&#x4EA4;&#x6362;&#xFF0C;&#x65E0;&#x6CD5;&#x7A33;&#x5B9A;&#x3002;</p>
<p>&#x6362;&#x6210;&#x6D4F;&#x89C8;&#x7F51;&#x9875;&#x7684;&#x4EBA;&#x4E5F;&#x4E00;&#x6837;&#xFF1A;&#x53EA;&#x8981;&#x59CB;&#x7EC8;&#x6CBF;&#x94FE;&#x63A5;&#x70B9;&#x51FB;&#xFF0C;&#x8D70;&#x8FDB; C&#x3001;D &#x4EE5;&#x540E;&#x5C31;&#x51FA;&#x4E0D;&#x6765;&#x4E86;&#x3002;</p>
<p>&#x6240;&#x4EE5;&#xFF0C;&#x5355;&#x9760;&#x6CBF;&#x94FE;&#x63A5;&#x4F20;&#x9012;&#x5206;&#x6570;&#x8FD8;&#x4E0D;&#x591F;&#x3002;</p>
<h2 id="&#x56DB;&#x3001;&#x52A0;&#x5165;&#x968F;&#x673A;&#x8DF3;&#x8F6C;&#xFF0C;&#x8BA9;&#x5206;&#x6570;&#x9010;&#x6E10;&#x7A33;&#x5B9A;"><a href="#&#x56DB;&#x3001;&#x52A0;&#x5165;&#x968F;&#x673A;&#x8DF3;&#x8F6C;&#xFF0C;&#x8BA9;&#x5206;&#x6570;&#x9010;&#x6E10;&#x7A33;&#x5B9A;"></a>&#x56DB;&#x3001;&#x52A0;&#x5165;&#x968F;&#x673A;&#x8DF3;&#x8F6C;&#xFF0C;&#x8BA9;&#x5206;&#x6570;&#x9010;&#x6E10;&#x7A33;&#x5B9A;</h2>
<p>&#x7ED9;&#x8FD9;&#x4E2A;&#x6D4F;&#x89C8;&#x8FC7;&#x7A0B;&#x52A0;&#x4E00;&#x6761;&#x89C4;&#x5219;&#xFF1A;</p>
<ul>
<li>80% &#x7684;&#x6982;&#x7387;&#x6CBF;&#x5F53;&#x524D;&#x9875;&#x9762;&#x7684;&#x94FE;&#x63A5;&#x7EE7;&#x7EED;&#x8D70;&#x3002;</li>
<li>20% &#x7684;&#x6982;&#x7387;&#x4E0D;&#x770B;&#x94FE;&#x63A5;&#xFF0C;&#x968F;&#x673A;&#x6253;&#x5F00;&#x56DB;&#x4E2A;&#x9875;&#x9762;&#x4E2D;&#x7684;&#x4E00;&#x4E2A;&#x3002;</li>
</ul>
<p>&#x8FD9;&#x91CC;&#x9009; 80% &#x662F;&#x4E3A;&#x4E86;&#x65B9;&#x4FBF;&#x8BA1;&#x7B97;&#xFF0C;&#x4E0D;&#x662F;&#x5FC5;&#x987B;&#x4F7F;&#x7528;&#x7684;&#x53C2;&#x6570;&#x3002;</p>
<p>&#x5BF9;&#x5E94;&#x5230;&#x5206;&#x6570;&#xFF0C;&#x6BCF;&#x8F6E;&#x5C06;&#x603B;&#x5206;&#x7684; 20% &#x5E73;&#x5747;&#x5206;&#x7ED9;&#x56DB;&#x4E2A;&#x9875;&#x9762;&#xFF0C;&#x6BCF;&#x9875;&#x5148;&#x5F97;&#x5230; 5 &#x5206;&#xFF1B;&#x5269;&#x4E0B;&#x7684;&#x90E8;&#x5206;&#x518D;&#x6CBF;&#x94FE;&#x63A5;&#x5206;&#x914D;&#xFF1A;</p>
<pre><code class="language-text">&#x67D0;&#x9875;&#x9762;&#x7684;&#x65B0;&#x5206;&#x6570;
    = 5 + 0.8 &#xD7; &#x6CBF;&#x5165;&#x94FE;&#x6536;&#x5230;&#x7684;&#x5206;&#x6570;
</code></pre>
<p>&#x4ECD;&#x4ECE;&#x6BCF;&#x9875; 25 &#x5206;&#x5F00;&#x59CB;&#xFF0C;B &#x7B2C;&#x4E00;&#x8F6E;&#x5F97;&#x5230;&#xFF1A;</p>
<pre><code class="language-text">B = 5 + 0.8 &#xD7; A &#x5206;&#x7ED9;&#x5B83;&#x7684; 12.5
  = 15
</code></pre>
<p>&#x7EE7;&#x7EED;&#x8BA1;&#x7B97;&#xFF0C;&#x540C;&#x4E00;&#x5F20;&#x56FE;&#x53D8;&#x6210;&#xFF1A;</p>
<table>
<thead>
<tr>
<th>&#x8F6E;&#x6B21;</th>
<th>A</th>
<th>B</th>
<th>C</th>
<th>D</th>
</tr>
</thead>
<tbody>
<tr>
<td>&#x521D;&#x59CB;</td>
<td>25</td>
<td>25</td>
<td>25</td>
<td>25</td>
</tr>
<tr>
<td>&#x7B2C;&#x4E00;&#x8F6E;</td>
<td>5</td>
<td>15</td>
<td>55</td>
<td>25</td>
</tr>
<tr>
<td>&#x7B2C;&#x4E8C;&#x8F6E;</td>
<td>5</td>
<td>7</td>
<td>39</td>
<td>49</td>
</tr>
<tr>
<td>&#x7B2C;&#x4E09;&#x8F6E;</td>
<td>5</td>
<td>7</td>
<td>51.8</td>
<td>36.2</td>
</tr>
<tr>
<td>&#x7A33;&#x5B9A;&#x540E;&#xFF0C;&#x7EA6;</td>
<td>5</td>
<td>7</td>
<td>46.11</td>
<td>41.89</td>
</tr>
</tbody>
</table>
<p>C&#x3001;D &#x7684;&#x9AD8;&#x4F4E;&#x4ECD;&#x4F1A;&#x6446;&#x52A8;&#xFF0C;&#x4F46;&#x5E45;&#x5EA6;&#x9010;&#x6E10;&#x51CF;&#x5C0F;&#x3002;&#x968F;&#x673A;&#x8DF3;&#x8F6C;&#x8BA9;&#x4EBA;&#x80FD;&#x79BB;&#x5F00;&#x90A3;&#x4E2A;&#x5C0F;&#x5708;&#x5B50;&#xFF0C;&#x4E5F;&#x8BA9;&#x6CA1;&#x6709;&#x5165;&#x94FE;&#x7684; A &#x4ECD;&#x6709;&#x88AB;&#x8BBF;&#x95EE;&#x7684;&#x673A;&#x4F1A;&#x3002;</p>
<p>&#x5982;&#x679C;&#x67D0;&#x9875;&#x9762;&#x6CA1;&#x6709;&#x51FA;&#x94FE;&#xFF0C;&#x539F;&#x672C;&#x8981;&#x6CBF;&#x94FE;&#x63A5;&#x5206;&#x914D;&#x7684;&#x90A3;&#x90E8;&#x5206;&#x5206;&#x6570;&#xFF0C;&#x4E5F;&#x53EF;&#x4EE5;&#x5747;&#x5300;&#x5206;&#x7ED9;&#x6240;&#x6709;&#x9875;&#x9762;&#xFF0C;&#x907F;&#x514D;&#x5206;&#x6570;&#x4E22;&#x5931;&#x3002;</p>
<p><strong>PageRank</strong> &#x5C31;&#x8FD9;&#x6837;&#x53CD;&#x590D;&#x66F4;&#x65B0;&#x5206;&#x6570;&#xFF0C;&#x76F4;&#x5230;&#x524D;&#x540E;&#x4E24;&#x8F6E;&#x8DB3;&#x591F;&#x63A5;&#x8FD1;&#x3002;&#x5F52;&#x4E00;&#x5316;&#x540E;&#x7684;&#x5206;&#x6570;&#xFF0C;&#x53EF;&#x4EE5;&#x7406;&#x89E3;&#x4E3A;&#x968F;&#x673A;&#x6D4F;&#x89C8;&#x8005;&#x957F;&#x671F;&#x51FA;&#x73B0;&#x5728;&#x5404;&#x9875;&#x9762;&#x7684;&#x6982;&#x7387;&#x3002;</p>
<p>&#x518D;&#x770B; B &#x548C; D&#xFF1A;&#x540C;&#x6837;&#x53EA;&#x6709;&#x4E00;&#x6761;&#x5165;&#x94FE;&#xFF0C;&#x6700;&#x540E;&#x5374;&#x662F; 7 &#x5206;&#x4E0E;&#x7EA6; 41.89 &#x5206;&#x3002;&#x533A;&#x522B;&#x6765;&#x81EA;&#x63A8;&#x8350;&#x8005;&#x7684;&#x5206;&#x6570;&#xFF0C;&#x4EE5;&#x53CA;&#x63A8;&#x8350;&#x8005;&#x628A;&#x5206;&#x6570;&#x5206;&#x7ED9;&#x4E86;&#x591A;&#x5C11;&#x5BF9;&#x8C61;&#x3002;</p>
<h2 id="&#x4E94;&#x3001;&#x5B83;&#x7684;&#x5C40;&#x9650;&#x662F;&#x4EC0;&#x4E48;&#xFF1F;"><a href="#&#x4E94;&#x3001;&#x5B83;&#x7684;&#x5C40;&#x9650;&#x662F;&#x4EC0;&#x4E48;&#xFF1F;"></a>&#x4E94;&#x3001;&#x5B83;&#x7684;&#x5C40;&#x9650;&#x662F;&#x4EC0;&#x4E48;&#xFF1F;</h2>
<p>&#x5982;&#x679C;&#x94FE;&#x63A5;&#x662F;&#x5E7F;&#x544A;&#x3001;&#x6279;&#x8BC4;&#xFF0C;&#x6216;&#x8005;&#x88AB;&#x4EBA;&#x523B;&#x610F;&#x5236;&#x9020;&#x7684;&#x76F8;&#x4E92;&#x63A8;&#x8350;&#xFF0C;&#x5206;&#x6570;&#x4F9D;&#x7136;&#x4F1A;&#x53D7;&#x5230;&#x5F71;&#x54CD;&#x3002;</p>
<p>&#x94FE;&#x63A5;&#x672C;&#x8EAB;&#x53EA;&#x662F;&#x63D0;&#x4F9B;&#x4E00;&#x79CD;&#x5F15;&#x7528;&#x4FE1;&#x53F7;&#xFF0C;&#x6216;&#x8005;&#x70ED;&#x70B9;&#x4FE1;&#x53F7;&#xFF0C;&#x5E76;&#x4E0D;&#x662F;&#x771F;&#x6B63;&#x7684;&#x4E8B;&#x5B9E;&#x8BC1;&#x660E;&#x3002;</p>
<p>&#x5168;&#x5C40;&#x91CD;&#x8981;&#x4E0D;&#x7B49;&#x4E8E;&#x5BF9;&#x5F53;&#x524D;&#x95EE;&#x9898;&#x6709;&#x7528;&#xFF1A;&#x4E00;&#x4E2A;&#x5230;&#x5904;&#x88AB;&#x5F15;&#x7528;&#x7684;&#x901A;&#x7528;&#x9875;&#x9762;&#xFF0C;&#x672A;&#x5FC5;&#x80FD;&#x56DE;&#x7B54;&#x67D0;&#x4E2A;&#x51B7;&#x95E8;&#x95EE;&#x9898;&#x3002;&#xFF08;&#x6D89;&#x53CA;&#x5230;&#x540E;&#x9762;&#x8981;&#x8BB2;&#x7684; PPR&#xFF0C;&#x4E00;&#x79CD;&#x56F4;&#x7ED5;&#x95EE;&#x9898;&#x79EF;&#x5206;&#x7684; PageRank&#xFF09;</p>
<p>&#x6210;&#x672C;&#x6D88;&#x8017;&#xFF1A;&#x5EFA;&#x7ACB;&#x548C;&#x7EF4;&#x62A4;&#x56FE;&#x3001;&#x8FED;&#x4EE3;&#x65F6;&#x53CD;&#x590D;&#x6CBF;&#x8FB9;&#x5206;&#x914D;&#x5206;&#x6570;&#xFF0C;&#x56FE;&#x53D1;&#x751F;&#x53D8;&#x5316;&#x540E;&#x7684;&#x6392;&#x540D;&#x66F4;&#x65B0;&#xFF0C;&#x8FD9;&#x4E9B;&#x90FD;&#x9700;&#x8981;&#x8BA1;&#x7B97;&#x751A;&#x81F3;&#x5B9E;&#x65F6;&#x8BA1;&#x7B97;&#xFF08;&#x8BBE;&#x5B9A;&#x8BEF;&#x5DEE;&#x9608;&#x503C;&#x548C;&#x8FED;&#x4EE3;&#x4E0A;&#x9650;&#x53EF;&#x4EE5;&#x7F13;&#x89E3;&#xFF09;&#x3002;</p>
<h2 id="&#x516D;&#x3001;&#x5B83;&#x600E;&#x6837;&#x7528;&#x5728; AI &#x5E94;&#x7528;&#x4E2D;&#xFF1F;"><a href="#&#x516D;&#x3001;&#x5B83;&#x600E;&#x6837;&#x7528;&#x5728; AI &#x5E94;&#x7528;&#x4E2D;&#xFF1F;"></a>&#x516D;&#x3001;&#x5B83;&#x600E;&#x6837;&#x7528;&#x5728; AI &#x5E94;&#x7528;&#x4E2D;&#xFF1F;</h2>
<p>&#x5047;&#x8BBE;&#x4F60;&#x8BA9; AI &#x6392;&#x67E5;&#xFF1A;</p>
<blockquote>
<p>&#x9000;&#x6B3E;&#x91D1;&#x989D;&#x4E3A;&#x4EC0;&#x4E48;&#x6709;&#x65F6;&#x591A;&#x4E86;&#x4E00;&#x5206;&#x94B1;&#xFF1F;</p>
</blockquote>
<p>&#x6A21;&#x578B;&#x5DF2;&#x7ECF;&#x770B;&#x5230;&#x4E86; <code>refund.py</code>&#xFF0C;&#x4F46;&#x5B8C;&#x6574;&#x9879;&#x76EE;&#x653E;&#x4E0D;&#x8FDB;&#x4E0A;&#x4E0B;&#x6587;&#x3002;&#x5148;&#x628A;&#x9879;&#x76EE;&#x7F29;&#x5C0F;&#x5230;&#x56DB;&#x4E2A;&#x6587;&#x4EF6;&#xFF0C;&#x7BAD;&#x5934;&#x8868;&#x793A;&#x51FD;&#x6570;&#x8C03;&#x7528;&#xFF1A;</p>
<pre><code class="language-text">order.py &#x7684; create_order()
    &#x2192; money.py &#x7684; round_amount()

refund.py &#x7684; create_refund()
    &#x2192; money.py &#x7684; round_amount()

money.py &#x7684; round_amount()
    &#x2192; precision.py &#x7684; quantize_amount()

precision.py&#xFF1A;&#x8FD9;&#x91CC;&#x6CA1;&#x6709;&#x7EE7;&#x7EED;&#x5411;&#x5916;&#x7684;&#x5F15;&#x7528;
</code></pre>
<p>&#x628A;&#x6587;&#x4EF6;&#x5F53;&#x6210;&#x8282;&#x70B9;&#xFF0C;&#x8C03;&#x7528;&#x5F53;&#x6210;&#x94FE;&#x63A5;&#x3002;&#x5148;&#x53EA;&#x7528;&#x524D;&#x6587; 80% &#x6CBF;&#x94FE;&#x63A5;&#x3001;20% &#x968F;&#x673A;&#x8DF3;&#x8F6C;&#x7684;&#x89C4;&#x5219;&#xFF0C;&#x4E0D;&#x52A0;&#x4EFB;&#x52A1;&#x504F;&#x7F6E;&#xFF0C;&#x65E0;&#x51FA;&#x94FE;&#x7684;&#x5206;&#x6570;&#x4E5F;&#x6309;&#x524D;&#x6587;&#x7EA6;&#x5B9A;&#x5747;&#x5300;&#x5206;&#x914D;&#x3002;&#x7B97;&#x51FA;&#x7684;&#x7A33;&#x5B9A;&#x5206;&#x6570;&#x7EA6;&#x4E3A;&#xFF1A;</p>
<table>
<thead>
<tr>
<th>&#x6587;&#x4EF6;</th>
<th>&#x6536;&#x5230;&#x51E0;&#x6761;&#x5F15;&#x7528;</th>
<th>&#x5206;&#x6570;</th>
</tr>
</thead>
<tbody>
<tr>
<td>order.py</td>
<td>0</td>
<td>13.02</td>
</tr>
<tr>
<td>refund.py</td>
<td>0</td>
<td>13.02</td>
</tr>
<tr>
<td>money.py</td>
<td>2</td>
<td>33.85</td>
</tr>
<tr>
<td>precision.py</td>
<td>1</td>
<td>40.10</td>
</tr>
</tbody>
</table>
<p><code>precision.py</code> &#x53EA;&#x88AB;&#x5F15;&#x7528;&#x4E00;&#x6B21;&#xFF0C;&#x5374;&#x6392;&#x5728;&#x524D;&#x9762;&#xFF1A;&#x8BA2;&#x5355;&#x4E0E;&#x9000;&#x6B3E;&#x7684;&#x5206;&#x6570;&#x5148;&#x6C47;&#x96C6;&#x5230; <code>money.py</code>&#xFF0C;&#x518D;&#x7531;&#x5B83;&#x4F20;&#x8FC7;&#x6765;&#x3002;</p>
<p>&#x5047;&#x8BBE;&#x4EE3;&#x7801;&#x5730;&#x56FE;&#x7684;&#x9884;&#x7B97;&#x53EA;&#x591F;&#x518D;&#x8865;&#x4E24;&#x5904;&#x5B9A;&#x4E49;&#xFF0C;&#x6309;&#x8FD9;&#x4EFD;&#x7B80;&#x5316;&#x6392;&#x540D;&#xFF0C;&#x53EF;&#x4EE5;&#x5148;&#x63D0;&#x4F9B;&#xFF1A;</p>
<pre><code class="language-text">money.py:
    def round_amount(value): ...

precision.py:
    def quantize_amount(value, digits=2): ...
</code></pre>
<p>&#x6A21;&#x578B;&#x73B0;&#x5728;&#x77E5;&#x9053;&#xFF0C;&#x9000;&#x6B3E;&#x5165;&#x53E3;&#x4E4B;&#x5916;&#x8FD8;&#x6709;&#x91D1;&#x989D;&#x5904;&#x7406;&#x548C;&#x7CBE;&#x5EA6;&#x5904;&#x7406;&#x8FD9;&#x4E24;&#x5904;&#x5B9A;&#x4E49;&#xFF0C;&#x53EF;&#x4EE5;&#x7EE7;&#x7EED;&#x8BFB;&#x53D6;&#x5B83;&#x4EEC;&#x7684;&#x5B9E;&#x73B0;&#x3002;&#x8FD9;&#x4EFD;&#x5730;&#x56FE;&#x6309;&#x4F18;&#x5148;&#x7EA7;&#x63D0;&#x4F9B;&#x7EBF;&#x7D22;&#xFF0C;&#x5E2E;&#x52A9; Agent &#x51B3;&#x5B9A;&#x4E0B;&#x4E00;&#x6B65;&#x770B;&#x54EA;&#x91CC;&#x3002;</p>
<p>Aider &#x7684; repo map &#x7528;&#x8FD9;&#x7C7B;&#x5173;&#x7CFB;&#x6392;&#x5E8F;&#x6765;&#x9009;&#x62E9;&#x4E0A;&#x4E0B;&#x6587;&#xFF1A;&#x63D0;&#x53D6;&#x7B26;&#x53F7;&#x7684;&#x5B9A;&#x4E49;&#x548C;&#x5F15;&#x7528;&#xFF0C;&#x8BA1;&#x7B97; PageRank&#xFF0C;&#x518D;&#x7EC4;&#x7EC7;&#x6210;&#x53D7; token &#x9884;&#x7B97;&#x9650;&#x5236;&#x7684;&#x4EE3;&#x7801;&#x5730;&#x56FE;&#x3002;&#x5B9E;&#x9645;&#x5B9E;&#x73B0;&#x8FD8;&#x4F1A;&#x7ED3;&#x5408;&#x5F15;&#x7528;&#x6743;&#x91CD;&#x548C;&#x5F53;&#x524D;&#x804A;&#x5929;&#x4E2D;&#x7684;&#x6587;&#x4EF6;&#xFF0C;&#x5C06;&#x6587;&#x4EF6;&#x5206;&#x6570;&#x5206;&#x914D;&#x7ED9;&#x5177;&#x4F53;&#x7B26;&#x53F7;&#x3002;</p>
<p>&#x4E2A;&#x4EBA;&#x8BA4;&#x4E3A; PageRank &#x5BF9; AI &#x6700;&#x91CD;&#x8981;&#x7684;&#x542F;&#x53D1;&#x662F;&#xFF1A;**&#x4ECE;&#x5355;&#x70B9;&#x8BC4;&#x4EF7;&#x8F6C;&#x5411;&#x5173;&#x7CFB;&#x7F51;&#x7EDC;&#x8BC4;&#x4EF7;&#xFF0C;&#x4ECE;&#x5C40;&#x90E8;&#x76F8;&#x4F3C;&#x5EA6;&#x8F6C;&#x5411;&#x5168;&#x5C40;&#x7ED3;&#x6784;&#x91CD;&#x8981;&#x6027;&#x3002;**&#x4ECA;&#x5929;&#x7684;&#x5927;&#x8BED;&#x8A00;&#x6A21;&#x578B;&#x64C5;&#x957F;&#x7406;&#x89E3;&#x6587;&#x672C;&#x3001;&#x8BED;&#x4E49;&#x548C;&#x4E0A;&#x4E0B;&#x6587;&#xFF0C;&#x4F46;&#x9762;&#x5BF9;&#x5927;&#x89C4;&#x6A21;&#x77E5;&#x8BC6;&#x7F51;&#x7EDC;&#x65F6;&#xFF0C;&#x4ECD;&#x7136;&#x9700;&#x8981;&#x56FE;&#x7B97;&#x6CD5;&#x5E2E;&#x52A9;&#x5B83;&#x7EC4;&#x7EC7;&#x548C;&#x53D1;&#x73B0;&#x5173;&#x7CFB;&#x3002;&#x800C; PageRank &#x6B63;&#x597D;&#x63D0;&#x4F9B;&#x4E86;&#x8FD9;&#x6837;&#x4E00;&#x79CD;&#x80FD;&#x529B;&#x3002;</p>
<pre><code class="language-python"><span class="hljs-comment"># PageRank &#x7684;&#x7B80;&#x5355;&#x5B9E;&#x73B0;&#xFF0C;&#x8FD8;&#x662F;&#x633A;&#x6709;&#x610F;&#x601D;&#xFF0C;&#x901A;&#x8FC7;&#x7528;&#x8FED;&#x4EE3;&#x66FF;&#x4EE3;&#x76F4;&#x63A5;&#x6C42;&#x9006;&#x77E9;&#x9635;&#xFF0C;&#x4F7F;&#x5F97;&#x4E5F;&#x80FD;&#x8FBE;&#x5230;&#x57FA;&#x672C;&#x7684;&#x7A33;&#x6001;&#xFF0C;&#x5C06;&#x65F6;&#x95F4;&#x590D;&#x6742;&#x5EA6;&#x4ECE; N &#x7684;&#x4E09;&#x6B21;&#x65B9;&#x6362;&#x5230;&#x5E73;&#x65B9;</span>
<span class="hljs-keyword">import</span> numpy <span class="hljs-keyword">as</span> np

<span class="hljs-function"><span class="hljs-keyword">def</span> <span class="hljs-title">pagerank</span>(<span class="hljs-params">graph, d=<span class="hljs-number">0.85</span>, max_iter=<span class="hljs-number">100</span>, tol=<span class="hljs-number">1e-8</span></span>):</span>
    <span class="hljs-string">&quot;&quot;&quot;
    graph:
        dict&#xFF0C;key &#x662F;&#x8282;&#x70B9;&#xFF0C;value &#x662F;&#x51FA;&#x94FE;&#x8282;&#x70B9;&#x5217;&#x8868;
    &quot;&quot;&quot;</span>
    nodes = <span class="hljs-built_in">list</span>(graph.keys())
    n = <span class="hljs-built_in">len</span>(nodes)

    index = {node: i <span class="hljs-keyword">for</span> i, node <span class="hljs-keyword">in</span> <span class="hljs-built_in">enumerate</span>(nodes)}

    <span class="hljs-comment"># &#x8F6C;&#x79FB;&#x77E9;&#x9635;&#xFF1A;&#x884C;&#x4EE3;&#x8868;&#x6765;&#x6E90;&#x8282;&#x70B9;&#xFF0C;&#x5217;&#x4EE3;&#x8868;&#x76EE;&#x6807;&#x8282;&#x70B9;</span>
    M = np.zeros((n, n))

    <span class="hljs-keyword">for</span> node, links <span class="hljs-keyword">in</span> graph.items():
        i = index[node]

        <span class="hljs-keyword">if</span> links:
            <span class="hljs-keyword">for</span> target <span class="hljs-keyword">in</span> links:
                M[i, index[target]] += <span class="hljs-number">1</span> / <span class="hljs-built_in">len</span>(links)
        <span class="hljs-keyword">else</span>:
            <span class="hljs-comment"># &#x6CA1;&#x6709;&#x51FA;&#x94FE;&#x7684;&#x8282;&#x70B9;&#xFF0C;&#x5C06;&#x6743;&#x91CD;&#x5206;&#x914D;&#x7ED9;&#x6240;&#x6709;&#x8282;&#x70B9;</span>
            M[i, :] = <span class="hljs-number">1</span> / n

    <span class="hljs-comment"># &#x521D;&#x59CB;&#x6982;&#x7387;&#x5206;&#x5E03;</span>
    pr = np.ones(n) / n

    <span class="hljs-keyword">for</span> _ <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(max_iter):
        new_pr = (
            (<span class="hljs-number">1</span> - d) / n
            + d * M.T.dot(pr)
        )

        <span class="hljs-keyword">if</span> np.linalg.norm(new_pr - pr, <span class="hljs-number">1</span>) &lt; tol:
            pr = new_pr
            <span class="hljs-keyword">break</span>

        pr = new_pr

    <span class="hljs-keyword">return</span> {
        node: <span class="hljs-built_in">float</span>(pr[index[node]])
        <span class="hljs-keyword">for</span> node <span class="hljs-keyword">in</span> nodes
    }


graph = {
    <span class="hljs-string">&quot;A&quot;</span>: [<span class="hljs-string">&quot;B&quot;</span>, <span class="hljs-string">&quot;C&quot;</span>],
    <span class="hljs-string">&quot;B&quot;</span>: [<span class="hljs-string">&quot;C&quot;</span>],
    <span class="hljs-string">&quot;C&quot;</span>: [<span class="hljs-string">&quot;A&quot;</span>],
    <span class="hljs-string">&quot;D&quot;</span>: [<span class="hljs-string">&quot;C&quot;</span>]
}

scores = pagerank(graph)

<span class="hljs-keyword">for</span> node, score <span class="hljs-keyword">in</span> <span class="hljs-built_in">sorted</span>(
    scores.items(),
    key=<span class="hljs-keyword">lambda</span> x: x[<span class="hljs-number">1</span>],
    reverse=<span class="hljs-literal">True</span>
):
    <span class="hljs-built_in">print</span>(node, <span class="hljs-built_in">round</span>(score, <span class="hljs-number">4</span>))

</code></pre>
<h2 id="&#x53C2;&#x8003;&#x8D44;&#x6599;"><a href="#&#x53C2;&#x8003;&#x8D44;&#x6599;"></a>&#x53C2;&#x8003;&#x8D44;&#x6599;</h2>
<ol>
<li>Brin&#x3001;Page&#xFF0C;The Anatomy of a Large-Scale Hypertextual Web Search Engine&#xFF0C;1998&#xFF0C;&#xA7;2.1&#xFF1A;https://snap.stanford.edu/class/cs224w-readings/Brin98Anatomy.pdf</li>
<li>NetworkX&#xFF0C;pagerank&#xFF1A;https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.link_analysis.pagerank_alg.pagerank.html</li>
<li>Aider&#xFF0C;Building a better repository map with tree sitter&#xFF1A;https://aider.chat/2023/10/22/repomap.html</li>
<li>Aider&#xFF0C;Repository map&#xFF1A;https://aider.chat/docs/repomap.html</li>
<li>Aider&#xFF0C;repo map &#x6E90;&#x7801;&#xFF0C;<code>get_ranked_tags</code> &#x4E2D;&#x7684;&#x56FE;&#x6784;&#x5EFA;&#x4E0E; PageRank &#x8C03;&#x7528;&#xFF1A;https://github.com/Aider-AI/aider/blob/main/aider/repomap.py</li>
</ol>
<p><em>LZ AI Note&#xFF5C;&#x8BB0;&#x5F55;&#x73B0;&#x8C61;&#xFF0C;&#x8FFD;&#x95EE;&#x672C;&#x8D28;&#x3002;&#x590D;&#x6742;&#x7684;&#x4E8B;&#x60C5;&#xFF0C;&#x7B80;&#x5355;&#x8BF4;&#x3002;</em></p>
`,n=[{level:1,title:"从网页排名到代码理解：PageRank 如何帮 AI 找到重要代码",children:[{level:2,title:"一、只数推荐票，漏掉了什么？",children:[]},{level:2,title:"二、让每个页面分配自己的分数",children:[]},{level:2,title:"三、只沿链接传分，会卡在哪里？",children:[]},{level:2,title:"四、加入随机跳转，让分数逐渐稳定",children:[]},{level:2,title:"五、它的局限是什么？",children:[]},{level:2,title:"六、它怎样用在 AI 应用中？",children:[]},{level:2,title:"参考资料",children:[]}]}];export{x as attributes,F as html,n as nestedHeaders};
