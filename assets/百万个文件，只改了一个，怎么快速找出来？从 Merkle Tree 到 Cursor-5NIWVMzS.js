const x={},F=`<!-- 写作锚点
读者收获：能通过四份数据的例子理解分层哈希、局部更新和成员证明，并区分 Cursor 文件同步与向量缓存的分工。
核心判断：逐层组合内容哈希，使根摘要能够代表整个数据集合，配合中间节点支持差异定位和成员验证。
如何推进：从百万文件同步的问题进入，用 A、B、C、D 构建树并演示更新与证明，再说明局限、常见应用和 Cursor 的增量索引。
-->
<h1 id="&#x767E;&#x4E07;&#x4E2A;&#x6587;&#x4EF6;&#xFF0C;&#x53EA;&#x6539;&#x4E86;&#x4E00;&#x4E2A;&#xFF0C;&#x600E;&#x4E48;&#x5FEB;&#x901F;&#x627E;&#x51FA;&#x6765;&#xFF1F;&#x4ECE; Merkle Tree &#x5230; Cursor"><a href="#&#x767E;&#x4E07;&#x4E2A;&#x6587;&#x4EF6;&#xFF0C;&#x53EA;&#x6539;&#x4E86;&#x4E00;&#x4E2A;&#xFF0C;&#x600E;&#x4E48;&#x5FEB;&#x901F;&#x627E;&#x51FA;&#x6765;&#xFF1F;&#x4ECE; Merkle Tree &#x5230; Cursor"></a>&#x767E;&#x4E07;&#x4E2A;&#x6587;&#x4EF6;&#xFF0C;&#x53EA;&#x6539;&#x4E86;&#x4E00;&#x4E2A;&#xFF0C;&#x600E;&#x4E48;&#x5FEB;&#x901F;&#x627E;&#x51FA;&#x6765;&#xFF1F;&#x4ECE; Merkle Tree &#x5230; Cursor</h1>
<h2 id="&#x4E00;&#x3001;Merkle Tree &#x662F;&#x4EC0;&#x4E48;&#xFF1F;"><a href="#&#x4E00;&#x3001;Merkle Tree &#x662F;&#x4EC0;&#x4E48;&#xFF1F;"></a><strong>&#x4E00;&#x3001;Merkle Tree &#x662F;&#x4EC0;&#x4E48;&#xFF1F;</strong></h2>
<p>Merkle Tree &#x662F;&#x4E00;&#x79CD;&#x57FA;&#x4E8E; Hash&#xFF08;&#x54C8;&#x5E0C;&#xFF09;&#x7684;&#x6811;&#x5F62;&#x6570;&#x636E;&#x7ED3;&#x6784;&#xFF0C;&#x4E3B;&#x8981;&#x7528;&#x4E8E;<strong>&#x9AD8;&#x6548;&#x9A8C;&#x8BC1;&#x5927;&#x91CF;&#x6570;&#x636E;&#x662F;&#x5426;&#x5B8C;&#x6574;&#x3001;&#x662F;&#x5426;&#x88AB;&#x7BE1;&#x6539;&#xFF0C;&#x4EE5;&#x53CA;&#x5FEB;&#x901F;&#x5B9A;&#x4F4D;&#x53D1;&#x751F;&#x53D8;&#x5316;&#x7684;&#x6570;&#x636E;</strong>&#x3002;</p>
<p>&#x6784;&#x5EFA;&#x65B9;&#x5F0F;&#x662F;&#xFF1A;</p>
<p>&#x5C06;&#x6BCF;&#x4EFD;&#x6570;&#x636E;&#x8BA1;&#x7B97;&#x6210; Hash&#xFF0C;&#x518D;&#x4E24;&#x4E24;&#x7EC4;&#x5408;&#x8BA1;&#x7B97;&#x7236;&#x8282;&#x70B9; Hash&#xFF0C;&#x9010;&#x5C42;&#x5411;&#x4E0A;&#xFF0C;&#x6700;&#x7EC8;&#x5F97;&#x5230;&#x4E00;&#x4E2A; Root Hash&#xFF08;&#x6839;&#x54C8;&#x5E0C;&#xFF09;&#xFF0C;&#x7528;&#x5B83;&#x4EE3;&#x8868;&#x6574;&#x4E2A;&#x6570;&#x636E;&#x96C6;&#x5408;&#x3002;</p>
<h2 id="&#x4E8C;&#x3001;&#x5B83;&#x89E3;&#x51B3;&#x4E86;&#x4EC0;&#x4E48;&#x95EE;&#x9898;&#xFF1F;"><a href="#&#x4E8C;&#x3001;&#x5B83;&#x89E3;&#x51B3;&#x4E86;&#x4EC0;&#x4E48;&#x95EE;&#x9898;&#xFF1F;"></a><strong>&#x4E8C;&#x3001;&#x5B83;&#x89E3;&#x51B3;&#x4E86;&#x4EC0;&#x4E48;&#x95EE;&#x9898;&#xFF1F;</strong></h2>
<p>&#x5047;&#x8BBE;&#x6709;&#x4E00;&#x4E2A;&#x9879;&#x76EE;&#xFF0C;&#x5305;&#x542B; 100 &#x4E07;&#x4E2A;&#x6587;&#x4EF6;&#xFF0C;&#x73B0;&#x5728;&#x9700;&#x8981;&#x5C06;&#x5B83;&#x540C;&#x6B65;&#x5230;&#x53E6;&#x4E00;&#x53F0;&#x673A;&#x5668;&#x3002;</p>
<p>&#x5982;&#x4F55;&#x5224;&#x65AD;&#x4E24;&#x53F0;&#x673A;&#x5668;&#x4E0A;&#x7684;&#x6587;&#x4EF6;&#x662F;&#x5426;&#x4E00;&#x81F4;&#xFF1F;</p>
<p>&#x6700;&#x7B80;&#x5355;&#x7684;&#x65B9;&#x6CD5;&#x662F;&#x9010;&#x4E2A;&#x6BD4;&#x8F83; 100 &#x4E07;&#x4E2A;&#x6587;&#x4EF6;&#xFF0C;&#x4F46;&#x8FD9;&#x6837;&#x505A;&#x6709;&#x51E0;&#x4E2A;&#x95EE;&#x9898;&#xFF1A;</p>
<ul>
<li>&#x6570;&#x636E;&#x91CF;&#x5927;&#xFF0C;&#x6BD4;&#x8F83;&#x6210;&#x672C;&#x9AD8;&#x3002;</li>
<li>&#x5F88;&#x96BE;&#x5FEB;&#x901F;&#x5B9A;&#x4F4D;&#x54EA;&#x4E9B;&#x6587;&#x4EF6;&#x53D1;&#x751F;&#x4E86;&#x53D8;&#x5316;&#x3002;</li>
<li>&#x5982;&#x679C;&#x53EA;&#x662F;&#x4FEE;&#x6539;&#x4E00;&#x4E2A;&#x6587;&#x4EF6;&#xFF0C;&#x4E5F;&#x53EF;&#x80FD;&#x4EA7;&#x751F;&#x5927;&#x91CF;&#x91CD;&#x590D;&#x5904;&#x7406;&#x3002;</li>
</ul>
<p>&#x6211;&#x4EEC;&#x5E0C;&#x671B;&#x5B9E;&#x73B0;&#xFF1A;</p>
<ol>
<li>&#x53EA;&#x6BD4;&#x8F83;&#x4E00;&#x4E2A;&#x5F88;&#x5C0F;&#x7684;&#x503C;&#xFF0C;&#x5C31;&#x80FD;&#x5224;&#x65AD;&#x6574;&#x4F53;&#x6570;&#x636E;&#x662F;&#x5426;&#x53D8;&#x5316;&#x3002;</li>
<li>&#x5982;&#x679C;&#x6570;&#x636E;&#x4E0D;&#x4E00;&#x81F4;&#xFF0C;&#x80FD;&#x591F;&#x5FEB;&#x901F;&#x5B9A;&#x4F4D;&#x53D8;&#x5316;&#x90E8;&#x5206;&#x3002;</li>
<li>&#x9A8C;&#x8BC1;&#x67D0;&#x4E2A;&#x6570;&#x636E;&#x662F;&#x5426;&#x5B58;&#x5728;&#xFF0C;&#x4E0D;&#x9700;&#x8981;&#x83B7;&#x53D6;&#x5168;&#x90E8;&#x6570;&#x636E;&#x3002;</li>
<li>&#x6570;&#x636E;&#x5C40;&#x90E8;&#x53D8;&#x5316;&#x65F6;&#xFF0C;&#x53EA;&#x66F4;&#x65B0;&#x76F8;&#x5173;&#x90E8;&#x5206;&#x3002;</li>
</ol>
<p>Merkle Tree &#x53EF;&#x4EE5;&#x505A;&#x5230;&#x8FD9;&#x4E9B;&#x3002;</p>
<h2 id="&#x4E09;&#x3001;Merkle Tree &#x7684;&#x6838;&#x5FC3;&#x539F;&#x7406;"><a href="#&#x4E09;&#x3001;Merkle Tree &#x7684;&#x6838;&#x5FC3;&#x539F;&#x7406;"></a><strong>&#x4E09;&#x3001;Merkle Tree &#x7684;&#x6838;&#x5FC3;&#x539F;&#x7406;</strong></h2>
<p>&#x5047;&#x8BBE;&#x6709; 4 &#x4EFD;&#x6570;&#x636E;&#xFF1A;</p>
<pre><code>A = Hello
B = World
C = Alice
D = Bob
</code></pre>
<p><strong>&#x7B2C;&#x4E00;&#x6B65;&#xFF1A;&#x8BA1;&#x7B97;&#x53F6;&#x5B50;&#x8282;&#x70B9; Hash&#x3002;</strong></p>
<pre><code>HA = Hash(A)
HB = Hash(B)
HC = Hash(C)
HD = Hash(D)
</code></pre>
<p><strong>&#x7B2C;&#x4E8C;&#x6B65;&#xFF1A;&#x4E24;&#x4E24;&#x7EC4;&#x5408;&#xFF0C;&#x8BA1;&#x7B97;&#x7236;&#x8282;&#x70B9; Hash&#x3002;</strong></p>
<pre><code>HAB = Hash(HA + HB)
HCD = Hash(HC + HD)
</code></pre>
<p><strong>&#x7B2C;&#x4E09;&#x6B65;&#xFF1A;&#x7EE7;&#x7EED;&#x5411;&#x4E0A;&#x8BA1;&#x7B97;&#x3002;</strong></p>
<pre><code>Root = Hash(HAB + HCD)
</code></pre>
<p>&#x5F62;&#x6210;&#x5982;&#x4E0B;&#x7ED3;&#x6784;&#xFF1A;</p>
<pre><code>             Root
           /      \\
         HAB      HCD
        /   \\    /   \\
       HA   HB  HC   HD
       |    |   |    |
       A    B   C    D
</code></pre>
<p>&#x8FD9;&#x5C31;&#x662F; Merkle Tree&#x3002;</p>
<p>&#x6CBF;&#x7740;&#x8FD9;&#x68F5;&#x6811;&#x53EF;&#x4EE5;&#x770B;&#x5230;&#xFF1A;</p>
<p><strong>&#x4EFB;&#x4F55;&#x53F6;&#x5B50;&#x8282;&#x70B9;&#x7684;&#x6570;&#x636E;&#x53D1;&#x751F;&#x53D8;&#x5316;&#xFF0C;&#x90FD;&#x4F1A;&#x5BFC;&#x81F4;&#x5B83;&#x7684; Hash &#x53D1;&#x751F;&#x53D8;&#x5316;&#xFF0C;&#x5E76;&#x9010;&#x5C42;&#x5F71;&#x54CD;&#x5230; Root&#x3002;</strong></p>
<p>&#x56E0;&#x6B64;&#xFF0C;Root Hash &#x53EF;&#x4EE5;&#x4F5C;&#x4E3A;&#x6574;&#x4E2A;&#x6570;&#x636E;&#x96C6;&#x5408;&#x7684;&#x6570;&#x5B57;&#x6307;&#x7EB9;&#x3002;</p>
<p>&#x8FD9;&#x91CC;&#x4F9D;&#x8D56;&#x5BC6;&#x7801;&#x5B66; Hash &#x51FD;&#x6570;&#x7684;&#x51E0;&#x4E2A;&#x6027;&#x8D28;&#xFF1A;</p>
<ul>
<li>&#x786E;&#x5B9A;&#x6027;&#xFF1A;&#x76F8;&#x540C;&#x8F93;&#x5165;&#x59CB;&#x7EC8;&#x5F97;&#x5230;&#x76F8;&#x540C; Hash&#x3002;</li>
<li>&#x96EA;&#x5D29;&#x6548;&#x5E94;&#xFF1A;&#x8F93;&#x5165;&#x5FAE;&#x5C0F;&#x53D8;&#x5316;&#xFF0C;&#x8F93;&#x51FA; Hash &#x5C31;&#x4F1A;&#x660E;&#x663E;&#x53D8;&#x5316;&#x3002;</li>
<li>&#x6297;&#x78B0;&#x649E;&#x6027;&#xFF1A;&#x5F88;&#x96BE;&#x627E;&#x5230;&#x4E24;&#x4E2A;&#x4E0D;&#x540C;&#x8F93;&#x5165;&#x4EA7;&#x751F;&#x76F8;&#x540C; Hash&#x3002;</li>
</ul>
<p>&#x5E38;&#x89C1;&#x7B97;&#x6CD5;&#x5305;&#x62EC; SHA-256&#x3002;</p>
<h2 id="&#x56DB;&#x3001;&#x5B83;&#x5982;&#x4F55;&#x53D1;&#x73B0;&#x6570;&#x636E;&#x53D8;&#x5316;&#xFF1F;"><a href="#&#x56DB;&#x3001;&#x5B83;&#x5982;&#x4F55;&#x53D1;&#x73B0;&#x6570;&#x636E;&#x53D8;&#x5316;&#xFF1F;"></a><strong>&#x56DB;&#x3001;&#x5B83;&#x5982;&#x4F55;&#x53D1;&#x73B0;&#x6570;&#x636E;&#x53D8;&#x5316;&#xFF1F;</strong></h2>
<p>&#x5047;&#x8BBE; B &#x7684;&#x5185;&#x5BB9;&#x53D1;&#x751F;&#x53D8;&#x5316;&#xFF1A;</p>
<pre><code>&#x539F;&#x6765;&#xFF1A;World
&#x73B0;&#x5728;&#xFF1A;World!!!
</code></pre>
<p>&#x90A3;&#x4E48;&#xFF1A;</p>
<pre><code>Hash(B) &#x53D1;&#x751F;&#x53D8;&#x5316;
    &#x2193;
HAB &#x53D1;&#x751F;&#x53D8;&#x5316;
    &#x2193;
Root &#x53D1;&#x751F;&#x53D8;&#x5316;
</code></pre>
<p>&#x4F46; HCD &#x5B8C;&#x5168;&#x4E0D;&#x9700;&#x8981;&#x91CD;&#x65B0;&#x8BA1;&#x7B97;&#x3002;</p>
<p>&#x56E0;&#x6B64;&#xFF1A;</p>
<p><strong>&#x5C40;&#x90E8;&#x6570;&#x636E;&#x53D1;&#x751F;&#x53D8;&#x5316;&#xFF0C;&#x53EA;&#x9700;&#x8981;&#x91CD;&#x65B0;&#x8BA1;&#x7B97;&#x4ECE;&#x5BF9;&#x5E94;&#x53F6;&#x5B50;&#x8282;&#x70B9;&#x5230;&#x6839;&#x8282;&#x70B9;&#x7684;&#x8DEF;&#x5F84;&#x3002;</strong></p>
<p>&#x5BF9;&#x4E8E; N &#x4E2A;&#x53F6;&#x5B50;&#x8282;&#x70B9;&#x7684;&#x5E73;&#x8861;&#x4E8C;&#x53C9;&#x6811;&#xFF1A;</p>
<table>
<thead>
<tr>
<th>&#x64CD;&#x4F5C;</th>
<th>&#x65F6;&#x95F4;&#x590D;&#x6742;&#x5EA6;</th>
</tr>
</thead>
<tbody>
<tr>
<td>&#x521D;&#x6B21;&#x6784;&#x5EFA;</td>
<td>O(N)</td>
</tr>
<tr>
<td>&#x5355;&#x4E2A;&#x53F6;&#x5B50;&#x66F4;&#x65B0;</td>
<td>O(log N)</td>
</tr>
<tr>
<td>Merkle Proof &#x9A8C;&#x8BC1;</td>
<td>O(log N)</td>
</tr>
</tbody>
</table>
<p>&#x8FD9;&#x91CC;&#x7684;&#x590D;&#x6742;&#x5EA6;&#x4E0D;&#x5305;&#x542B;&#x8BFB;&#x53D6;&#x6587;&#x4EF6;&#x3001;&#x7F51;&#x7EDC;&#x4F20;&#x8F93;&#x7B49;&#x989D;&#x5916;&#x6210;&#x672C;&#x3002;</p>
<h2 id="&#x4E94;&#x3001;Merkle Proof&#xFF1A;&#x5982;&#x4F55;&#x8BC1;&#x660E;&#x67D0;&#x6761;&#x6570;&#x636E;&#x5B58;&#x5728;&#xFF1F;"><a href="#&#x4E94;&#x3001;Merkle Proof&#xFF1A;&#x5982;&#x4F55;&#x8BC1;&#x660E;&#x67D0;&#x6761;&#x6570;&#x636E;&#x5B58;&#x5728;&#xFF1F;"></a><strong>&#x4E94;&#x3001;Merkle Proof&#xFF1A;&#x5982;&#x4F55;&#x8BC1;&#x660E;&#x67D0;&#x6761;&#x6570;&#x636E;&#x5B58;&#x5728;&#xFF1F;</strong></h2>
<p>&#x9664;&#x4E86;&#x6BD4;&#x8F83;&#x5DEE;&#x5F02;&#xFF0C;Merkle Tree &#x8FD8;&#x80FD;&#x8BC1;&#x660E;&#x67D0;&#x6761;&#x6570;&#x636E;&#x662F;&#x5426;&#x5C5E;&#x4E8E;&#x4E00;&#x4E2A;&#x96C6;&#x5408;&#x3002;</p>
<p>&#x5047;&#x8BBE;&#x4E00;&#x4E2A;&#x533A;&#x5757;&#x5305;&#x542B; 100 &#x4E07;&#x7B14;&#x4EA4;&#x6613;&#xFF0C;&#x6211;&#x60F3;&#x8BC1;&#x660E;&#x4EA4;&#x6613; B &#x786E;&#x5B9E;&#x5B58;&#x5728;&#x4E8E;&#x8FD9;&#x4E2A;&#x533A;&#x5757;&#x4E2D;&#x3002;</p>
<p>&#x4E00;&#x79CD;&#x76F4;&#x63A5;&#x7684;&#x505A;&#x6CD5;&#x662F;&#x83B7;&#x53D6;&#x5168;&#x90E8;&#x4EA4;&#x6613;&#xFF0C;&#x518D;&#x4ECE;&#x4E2D;&#x67E5;&#x627E;&#x3002;</p>
<p>Merkle Tree &#x53EA;&#x9700;&#x8981;&#x63D0;&#x4F9B;&#xFF1A;</p>
<ul>
<li>&#x4EA4;&#x6613; B&#x3002;</li>
<li>H(A)&#x3002;</li>
<li>H(CD)&#x3002;</li>
<li>&#x53EF;&#x4FE1;&#x7684; Root Hash&#x3002;</li>
</ul>
<p>&#x9A8C;&#x8BC1;&#x8FC7;&#x7A0B;&#xFF1A;</p>
<pre><code>&#x5DF2;&#x77E5; B
  &#x2193;
&#x8BA1;&#x7B97; HB
  &#x2193;
&#x7ED3;&#x5408; HA&#xFF0C;&#x8BA1;&#x7B97; HAB
  &#x2193;
&#x7ED3;&#x5408; HCD&#xFF0C;&#x8BA1;&#x7B97; Root
  &#x2193;
&#x4E0E;&#x53EF;&#x4FE1; Root &#x6BD4;&#x8F83;
  &#x2193;
&#x4E00;&#x81F4;&#xFF1A;&#x8BC1;&#x660E; B &#x5C5E;&#x4E8E;&#x8FD9;&#x4E2A;&#x6570;&#x636E;&#x96C6;&#x5408;
</code></pre>
<p>&#x6574;&#x4E2A;&#x8FC7;&#x7A0B;&#x4E0D;&#x9700;&#x8981;&#x77E5;&#x9053; A&#x3001;C&#x3001;D &#x7684;&#x539F;&#x59CB;&#x5185;&#x5BB9;&#x3002;</p>
<p>&#x5BF9;&#x4E8E; 100 &#x4E07;&#x6761;&#x6570;&#x636E;&#xFF0C;&#x5E73;&#x8861;&#x4E8C;&#x53C9;&#x6811;&#x901A;&#x5E38;&#x53EA;&#x9700;&#x8981;&#x7EA6; 20 &#x4E2A;&#x5144;&#x5F1F;&#x8282;&#x70B9; Hash&#xFF0C;&#x5C31;&#x80FD;&#x5B8C;&#x6210;&#x8BC1;&#x660E;&#x3002;</p>
<p>&#x7528;&#x4E8E;&#x6BD4;&#x8F83;&#x7684; Root Hash &#x5FC5;&#x987B;&#x53EF;&#x4FE1;&#x3002;&#x533A;&#x5757;&#x94FE;&#x901A;&#x5E38;&#x901A;&#x8FC7;&#x533A;&#x5757;&#x5934;&#x3001;&#x6570;&#x5B57;&#x7B7E;&#x540D;&#x548C;&#x5171;&#x8BC6;&#x673A;&#x5236;&#x7B49;&#x65B9;&#x5F0F;&#x4FDD;&#x8BC1;&#x8FD9;&#x4E00;&#x70B9;&#x3002;</p>
<h2 id="&#x516D;&#x3001;Merkle Tree &#x6709;&#x4EC0;&#x4E48;&#x5C40;&#x9650;&#x6027;&#xFF1F;"><a href="#&#x516D;&#x3001;Merkle Tree &#x6709;&#x4EC0;&#x4E48;&#x5C40;&#x9650;&#x6027;&#xFF1F;"></a><strong>&#x516D;&#x3001;Merkle Tree &#x6709;&#x4EC0;&#x4E48;&#x5C40;&#x9650;&#x6027;&#xFF1F;</strong></h2>
<table>
<thead>
<tr>
<th>&#x5C40;&#x9650;&#x6027;</th>
<th>&#x8BF4;&#x660E;</th>
</tr>
</thead>
<tbody>
<tr>
<td>&#x4E0D;&#x80FD;&#x6062;&#x590D;&#x6570;&#x636E;</td>
<td>Root Hash &#x53EA;&#x80FD;&#x9A8C;&#x8BC1;&#xFF0C;&#x4E0D;&#x80FD;&#x8FD8;&#x539F;&#x539F;&#x59CB;&#x5185;&#x5BB9;</td>
</tr>
<tr>
<td>&#x9700;&#x8981;&#x53EF;&#x4FE1; Root</td>
<td>&#x5982;&#x679C;&#x6839;&#x54C8;&#x5E0C;&#x4E0D;&#x53EF;&#x4FE1;&#xFF0C;&#x9A8C;&#x8BC1;&#x5C31;&#x5931;&#x53BB;&#x610F;&#x4E49;</td>
</tr>
<tr>
<td>&#x521D;&#x6B21;&#x6784;&#x5EFA;&#x6709;&#x6210;&#x672C;</td>
<td>&#x9700;&#x8981;&#x8BFB;&#x53D6;&#x6570;&#x636E;&#x5E76;&#x8BA1;&#x7B97; Hash</td>
</tr>
<tr>
<td>&#x9700;&#x8981;&#x7EF4;&#x62A4;&#x6811;&#x7ED3;&#x6784;</td>
<td>&#x63D2;&#x5165;&#x3001;&#x5220;&#x9664;&#x3001;&#x66F4;&#x65B0;&#x90FD;&#x9700;&#x8981;&#x7EF4;&#x62A4;&#x8282;&#x70B9;</td>
</tr>
</tbody>
</table>
<p>&#x5B9E;&#x9645;&#x5B9E;&#x73B0;&#x65F6;&#xFF0C;&#x8FD8;&#x8981;&#x7EA6;&#x5B9A;&#x6587;&#x4EF6;&#x8DEF;&#x5F84;&#x3001;&#x8282;&#x70B9;&#x987A;&#x5E8F;&#x3001;&#x7A7A;&#x8282;&#x70B9;&#x3001;&#x7F16;&#x7801;&#x65B9;&#x5F0F;&#x7B49;&#x7EC6;&#x8282;&#x3002;</p>
<p>&#x4F8B;&#x5982;&#xFF0C;&#x4E24;&#x4E2A;&#x6587;&#x4EF6;&#x5185;&#x5BB9;&#x4E00;&#x6837;&#xFF0C;&#x4F46;&#x6587;&#x4EF6;&#x540D;&#x4E0D;&#x540C;&#xFF0C;&#x662F;&#x5426;&#x5E94;&#x8BE5;&#x88AB;&#x8BA4;&#x4E3A;&#x76F8;&#x540C;&#xFF1F;&#x8FD9;&#x53D6;&#x51B3;&#x4E8E;&#x662F;&#x5426;&#x5C06;&#x6587;&#x4EF6;&#x8DEF;&#x5F84;&#x7EB3;&#x5165; Hash&#x3002;</p>
<h2 id="&#x4E03;&#x3001;Merkle Tree &#x7684;&#x5178;&#x578B;&#x5E94;&#x7528;"><a href="#&#x4E03;&#x3001;Merkle Tree &#x7684;&#x5178;&#x578B;&#x5E94;&#x7528;"></a><strong>&#x4E03;&#x3001;Merkle Tree &#x7684;&#x5178;&#x578B;&#x5E94;&#x7528;</strong></h2>
<p><strong>1. &#x533A;&#x5757;&#x94FE;</strong></p>
<p>Bitcoin &#x5C06;&#x533A;&#x5757;&#x4E2D;&#x7684;&#x4EA4;&#x6613;&#x7EC4;&#x7EC7;&#x6210; Merkle Tree&#xFF0C;&#x533A;&#x5757;&#x5934;&#x53EA;&#x4FDD;&#x5B58; Merkle Root&#x3002;</p>
<p>&#x8F7B;&#x91CF;&#x7EA7;&#x5BA2;&#x6237;&#x7AEF;&#x53EF;&#x4EE5;&#x901A;&#x8FC7; Merkle Proof &#x9A8C;&#x8BC1;&#x67D0;&#x7B14;&#x4EA4;&#x6613;&#x662F;&#x5426;&#x5B58;&#x5728;&#xFF0C;&#x4E0D;&#x9700;&#x8981;&#x4E0B;&#x8F7D;&#x5B8C;&#x6574;&#x533A;&#x5757;&#x3002;</p>
<p><strong>2. Git</strong></p>
<p>Git &#x4F7F;&#x7528; Merkle DAG &#x601D;&#x60F3;&#xFF1A;</p>
<ul>
<li>Blob&#xFF1A;&#x6587;&#x4EF6;&#x5185;&#x5BB9;&#x3002;</li>
<li>Tree&#xFF1A;&#x76EE;&#x5F55;&#x7ED3;&#x6784;&#x3002;</li>
<li>Commit&#xFF1A;&#x63D0;&#x4EA4;&#x4FE1;&#x606F;&#x53CA;&#x5176;&#x5F15;&#x7528;&#x7684; Tree &#x548C;&#x7236;&#x63D0;&#x4EA4;&#x3002;</li>
</ul>
<p>&#x5BF9;&#x8C61;&#x901A;&#x8FC7;&#x5185;&#x5BB9; Hash &#x6807;&#x8BC6;&#x3002;</p>
<p>&#x6587;&#x4EF6;&#x53D1;&#x751F;&#x53D8;&#x5316;&#xFF0C;&#x5BF9;&#x5E94; Blob Hash &#x53D8;&#x5316;&#xFF0C;&#x4E0A;&#x5C42; Tree Hash &#x4E5F;&#x4F1A;&#x53D8;&#x5316;&#x3002;</p>
<p>&#x56E0;&#x6B64; Git &#x80FD;&#x591F;&#x9AD8;&#x6548;&#x7BA1;&#x7406;&#x7248;&#x672C;&#x3001;&#x590D;&#x7528;&#x5BF9;&#x8C61;&#x548C;&#x68C0;&#x6D4B;&#x5185;&#x5BB9;&#x53D8;&#x5316;&#x3002;</p>
<p><strong>3. &#x5206;&#x5E03;&#x5F0F;&#x5B58;&#x50A8;</strong></p>
<p>&#x4F8B;&#x5982; IPFS&#xFF0C;&#x901A;&#x8FC7;&#x5185;&#x5BB9;&#x5BFB;&#x5740;&#x548C; Merkle DAG &#x7EC4;&#x7EC7;&#x6570;&#x636E;&#x3002;</p>
<p>&#x4E0B;&#x8F7D;&#x8005;&#x53EF;&#x4EE5;&#x901A;&#x8FC7;&#x6839; Hash &#x9A8C;&#x8BC1;&#x6570;&#x636E;&#x662F;&#x5426;&#x5B8C;&#x6574;&#x3001;&#x662F;&#x5426;&#x88AB;&#x7BE1;&#x6539;&#x3002;</p>
<p><strong>4. &#x5206;&#x5E03;&#x5F0F;&#x6570;&#x636E;&#x5E93;</strong></p>
<p>&#x4E24;&#x4E2A;&#x6570;&#x636E;&#x5E93;&#x526F;&#x672C;&#x53EF;&#x4EE5;&#x5206;&#x522B;&#x6784;&#x5EFA; Merkle Tree&#x3002;</p>
<p>&#x5148;&#x6BD4;&#x8F83; Root&#xFF0C;&#x5982;&#x679C;&#x4E0D;&#x4E00;&#x81F4;&#xFF0C;&#x5C31;&#x9010;&#x5C42;&#x6BD4;&#x8F83;&#x5B50;&#x6811;&#xFF0C;&#x5FEB;&#x901F;&#x5B9A;&#x4F4D;&#x4E0D;&#x540C;&#x7684;&#x6570;&#x636E;&#x8303;&#x56F4;&#x3002;</p>
<p>&#x8FD9;&#x79CD;&#x65B9;&#x5F0F;&#x5E38;&#x7528;&#x4E8E;&#x53CD;&#x71B5;&#x540C;&#x6B65;&#xFF08;Anti-Entropy&#xFF09;&#x3002;</p>
<h2 id="&#x516B;&#x3001;&#x91CD;&#x70B9;&#xFF1A;Cursor &#x4E3A;&#x4EC0;&#x4E48;&#x4F7F;&#x7528; Merkle Tree&#xFF1F;"><a href="#&#x516B;&#x3001;&#x91CD;&#x70B9;&#xFF1A;Cursor &#x4E3A;&#x4EC0;&#x4E48;&#x4F7F;&#x7528; Merkle Tree&#xFF1F;"></a><strong>&#x516B;&#x3001;&#x91CD;&#x70B9;&#xFF1A;Cursor &#x4E3A;&#x4EC0;&#x4E48;&#x4F7F;&#x7528; Merkle Tree&#xFF1F;</strong></h2>
<p>Cursor &#x5B98;&#x65B9;&#x516C;&#x5F00;&#x4ECB;&#x7ECD;&#x8FC7; Merkle Tree &#x5728; Codebase Indexing&#xFF08;&#x4EE3;&#x7801;&#x5E93;&#x7D22;&#x5F15;&#xFF09;&#x4E2D;&#x7684;&#x5E94;&#x7528;&#x3002;</p>
<p>&#x8FD9;&#x91CC;&#x8981;&#x89E3;&#x51B3;&#x7684;&#x662F;&#xFF1A;</p>
<p><strong>&#x7528;&#x6237;&#x53EA;&#x4FEE;&#x6539;&#x4E00;&#x4E2A;&#x6587;&#x4EF6;&#x65F6;&#xFF0C;&#x6CA1;&#x5FC5;&#x8981;&#x91CD;&#x65B0;&#x4E0A;&#x4F20;&#x548C;&#x7D22;&#x5F15;&#x6574;&#x4E2A;&#x4EE3;&#x7801;&#x5E93;&#x3002;</strong></p>
<p>&#x5047;&#x8BBE;&#x9879;&#x76EE;&#x6709; 50,000 &#x4E2A;&#x6587;&#x4EF6;&#x3002;</p>
<p>Cursor &#x9700;&#x8981;&#x5BF9;&#x4EE3;&#x7801;&#x8FDB;&#x884C;&#xFF1A;</p>
<ul>
<li>Chunking&#xFF1A;&#x4EE3;&#x7801;&#x5207;&#x5206;&#x3002;</li>
<li>Embedding&#xFF1A;&#x5411;&#x91CF;&#x5316;&#x3002;</li>
<li>Vector Storage&#xFF1A;&#x5411;&#x91CF;&#x5B58;&#x50A8;&#x3002;</li>
</ul>
<p>&#x5982;&#x679C;&#x6BCF;&#x6B21;&#x4FEE;&#x6539;&#x90FD;&#x91CD;&#x65B0;&#x5904;&#x7406;&#x5168;&#x90E8;&#x6587;&#x4EF6;&#xFF0C;&#x6210;&#x672C;&#x4F1A;&#x5F88;&#x9AD8;&#x3002;</p>
<p>&#x5B83;&#x7684;&#x589E;&#x91CF;&#x540C;&#x6B65;&#x601D;&#x8DEF;&#x53EF;&#x4EE5;&#x6982;&#x62EC;&#x4E3A;&#xFF1A;</p>
<ol>
<li>&#x626B;&#x63CF;&#x672C;&#x5730;&#x4EE3;&#x7801;&#x5E93;&#xFF0C;&#x8BA1;&#x7B97;&#x6587;&#x4EF6; Hash&#x3002;</li>
<li>&#x6839;&#x636E;&#x6587;&#x4EF6;&#x548C;&#x76EE;&#x5F55; Hash &#x6784;&#x5EFA; Merkle Tree&#x3002;</li>
<li>&#x5C06;&#x672C;&#x5730; Tree &#x4E0E;&#x670D;&#x52A1;&#x7AEF; Tree &#x6BD4;&#x8F83;&#x3002;</li>
<li>&#x9010;&#x5C42;&#x5B9A;&#x4F4D;&#x53D1;&#x751F;&#x53D8;&#x5316;&#x7684;&#x76EE;&#x5F55;&#x548C;&#x6587;&#x4EF6;&#x3002;</li>
<li>&#x53EA;&#x4E0A;&#x4F20;&#x53D8;&#x5316;&#x7684;&#x6587;&#x4EF6;&#xFF0C;&#x5E76;&#x540C;&#x6B65;&#x5220;&#x9664;&#x7684;&#x6587;&#x4EF6;&#x3002;</li>
<li>&#x5BF9;&#x53D8;&#x5316;&#x6587;&#x4EF6;&#x91CD;&#x65B0;&#x6267;&#x884C; Chunking &#x548C; Embedding&#x3002;</li>
</ol>
<p>&#x4E3E;&#x4E2A;&#x4F8B;&#x5B50;&#xFF1A;</p>
<pre><code>project/
&#x251C;&#x2500;&#x2500; src/
&#x2502;   &#x251C;&#x2500;&#x2500; user.ts       &#x2190; &#x4FEE;&#x6539;
&#x2502;   &#x2514;&#x2500;&#x2500; order.ts
&#x251C;&#x2500;&#x2500; components/
&#x2502;   &#x251C;&#x2500;&#x2500; button.tsx
&#x2502;   &#x2514;&#x2500;&#x2500; table.tsx
&#x2514;&#x2500;&#x2500; utils/
    &#x251C;&#x2500;&#x2500; date.ts
    &#x2514;&#x2500;&#x2500; format.ts
</code></pre>
<p>&#x7528;&#x6237;&#x53EA;&#x4FEE;&#x6539; <code>user.ts</code>&#x3002;</p>
<p>Merkle Tree &#x6BD4;&#x8F83;&#x540E;&#x53D1;&#x73B0;&#xFF1A;</p>
<pre><code>src/          Hash &#x4E0D;&#x4E00;&#x81F4;
components/   Hash &#x4E00;&#x81F4;
utils/        Hash &#x4E00;&#x81F4;
</code></pre>
<p>&#x4E8E;&#x662F;&#x53EA;&#x9700;&#x8981;&#x5904;&#x7406; <code>src/user.ts</code>&#xFF0C;&#x5176;&#x4ED6;&#x6587;&#x4EF6;&#x4E0D;&#x9700;&#x8981;&#x91CD;&#x65B0;&#x4E0A;&#x4F20;&#x3002;</p>
<h3 id="&#x8FDB;&#x4E00;&#x6B65;&#x4F18;&#x5316;&#xFF1A;Embedding Cache"><a href="#&#x8FDB;&#x4E00;&#x6B65;&#x4F18;&#x5316;&#xFF1A;Embedding Cache"></a><strong>&#x8FDB;&#x4E00;&#x6B65;&#x4F18;&#x5316;&#xFF1A;Embedding Cache</strong></h3>
<p>&#x6587;&#x4EF6;&#x4E0A;&#x4F20;&#x51CF;&#x5C11;&#x4E86;&#xFF0C;Embedding &#x7684;&#x8BA1;&#x7B97;&#x6210;&#x672C;&#x4E5F;&#x9700;&#x8981;&#x63A7;&#x5236;&#x3002;</p>
<p>&#x5047;&#x8BBE;&#x4E00;&#x4E2A;&#x6587;&#x4EF6;&#x88AB;&#x5207;&#x5206;&#x6210; 100 &#x4E2A;&#x4EE3;&#x7801;&#x5757;&#xFF0C;&#x53EA;&#x4FEE;&#x6539;&#x4E86;&#x5176;&#x4E2D;&#x4E00;&#x4E2A;&#x3002;</p>
<p>&#x53EF;&#x4EE5;&#x5BF9;&#x6BCF;&#x4E2A; Chunk &#x8BA1;&#x7B97; Content Hash&#xFF1A;</p>
<pre><code>Chunk A &#x2192; Hash A
Chunk B &#x2192; Hash B
Chunk C &#x2192; Hash C
</code></pre>
<p>&#x7136;&#x540E;&#x67E5;&#x8BE2; Embedding Cache&#xFF1A;</p>
<pre><code>Hash A &#x2192; &#x547D;&#x4E2D; &#x2192; &#x590D;&#x7528;&#x65E7; Embedding
Hash B &#x2192; &#x672A;&#x547D;&#x4E2D; &#x2192; &#x91CD;&#x65B0;&#x8BA1;&#x7B97;
Hash C &#x2192; &#x547D;&#x4E2D; &#x2192; &#x590D;&#x7528;&#x65E7; Embedding
</code></pre>
<p>&#x8FD9;&#x6837;&#x5C31;&#x53EA;&#x9700;&#x4E3A;&#x53D8;&#x5316;&#x7684;&#x4EE3;&#x7801;&#x5757;&#x91CD;&#x65B0;&#x8BA1;&#x7B97; Embedding&#x3002;</p>
<p>&#x8FD9;&#x4E09;&#x4E2A;&#x7EC4;&#x4EF6;&#x5404;&#x6709;&#x5206;&#x5DE5;&#xFF1A;</p>
<table>
<thead>
<tr>
<th>&#x7EC4;&#x4EF6;</th>
<th>&#x4F5C;&#x7528;</th>
</tr>
</thead>
<tbody>
<tr>
<td>Merkle Tree</td>
<td>&#x5B9A;&#x4F4D;&#x53D8;&#x5316;&#x6587;&#x4EF6;</td>
</tr>
<tr>
<td>Content Hash</td>
<td>&#x5224;&#x65AD;&#x4EE3;&#x7801;&#x5757;&#x5185;&#x5BB9;&#x662F;&#x5426;&#x53D8;&#x5316;</td>
</tr>
<tr>
<td>Embedding Cache</td>
<td>&#x590D;&#x7528;&#x5DF2;&#x6709;&#x5411;&#x91CF;&#xFF0C;&#x907F;&#x514D;&#x91CD;&#x590D;&#x8BA1;&#x7B97;</td>
</tr>
</tbody>
</table>
<p>&#x4E0D;&#x8FC7;&#xFF0C;&#x6587;&#x4EF6;&#x91CD;&#x65B0;&#x5207;&#x5206;&#x540E;&#xFF0C;Chunk &#x8FB9;&#x754C;&#x53EF;&#x80FD;&#x53D1;&#x751F;&#x53D8;&#x5316;&#xFF0C;&#x56E0;&#x6B64;&#x4E0D;&#x4FDD;&#x8BC1;&#x5176;&#x4ED6;&#x6240;&#x6709; Chunk &#x90FD;&#x80FD;&#x547D;&#x4E2D;&#x7F13;&#x5B58;&#x3002;</p>
<h2 id="&#x4E5D;&#x3001;AI &#x65F6;&#x4EE3;&#xFF0C;&#x91CD;&#x8981;&#x6027;&#x51F8;&#x663E;"><a href="#&#x4E5D;&#x3001;AI &#x65F6;&#x4EE3;&#xFF0C;&#x91CD;&#x8981;&#x6027;&#x51F8;&#x663E;"></a><strong>&#x4E5D;&#x3001;AI &#x65F6;&#x4EE3;&#xFF0C;&#x91CD;&#x8981;&#x6027;&#x51F8;&#x663E;</strong></h2>
<p>Merkle Tree &#x672C;&#x8D28;&#x4E0A;&#x662F;&#x4E00;&#x79CD;&#x5229;&#x7528; Hash &#x6784;&#x5EFA;&#x7684;&#x5206;&#x5C42;&#x6570;&#x636E;&#x6458;&#x8981;&#x7ED3;&#x6784;&#x3002;</p>
<p>&#x5B83;&#x80FD;&#x505A;&#x4E09;&#x4EF6;&#x4E8B;&#xFF1A;</p>
<ol>
<li><strong>&#x6574;&#x4F53;&#x6821;&#x9A8C;</strong>&#xFF1A;&#x901A;&#x8FC7; Root Hash &#x5224;&#x65AD;&#x6570;&#x636E;&#x96C6;&#x5408;&#x662F;&#x5426;&#x53D1;&#x751F;&#x53D8;&#x5316;&#x3002;</li>
<li><strong>&#x589E;&#x91CF;&#x6BD4;&#x8F83;</strong>&#xFF1A;&#x901A;&#x8FC7;&#x9010;&#x5C42;&#x6BD4;&#x8F83; Hash&#xFF0C;&#x5FEB;&#x901F;&#x5B9A;&#x4F4D;&#x53D8;&#x5316;&#x90E8;&#x5206;&#x3002;</li>
<li><strong>&#x6210;&#x5458;&#x8BC1;&#x660E;</strong>&#xFF1A;&#x901A;&#x8FC7; Merkle Proof&#xFF0C;&#x4E0D;&#x83B7;&#x53D6;&#x5168;&#x90E8;&#x6570;&#x636E;&#x5C31;&#x80FD;&#x9A8C;&#x8BC1;&#x67D0;&#x6761;&#x6570;&#x636E;&#x662F;&#x5426;&#x5B58;&#x5728;&#x3002;</li>
</ol>
<p>&#x5728;&#x5DE5;&#x7A0B;&#x91CC;&#xFF0C;&#x8FD9;&#x51E0;&#x90E8;&#x5206;&#x7684;&#x5206;&#x5DE5;&#x662F;&#xFF1A;</p>
<p><strong>Merkle Tree &#x8D1F;&#x8D23;&#x53D1;&#x73B0;&#x53D8;&#x5316;&#xFF0C;Content Hash &#x8D1F;&#x8D23;&#x8BC6;&#x522B;&#x5185;&#x5BB9;&#xFF0C;Cache &#x8D1F;&#x8D23;&#x590D;&#x7528;&#x8BA1;&#x7B97;&#x7ED3;&#x679C;&#x3002;</strong></p>
<p>&#x5B83;&#x6B63;&#x5728;&#x6210;&#x4E3A;&#x90E8;&#x5206; AI Coding &#x7CFB;&#x7EDF;&#x5B9E;&#x73B0;&#x9AD8;&#x6548;&#x4EE3;&#x7801;&#x5E93;&#x7D22;&#x5F15;&#x4E0E;&#x589E;&#x91CF;&#x540C;&#x6B65;&#x7684;&#x91CD;&#x8981;&#x6280;&#x672F;&#x624B;&#x6BB5;&#x3002;</p>
`,E=[{level:1,title:"百万个文件，只改了一个，怎么快速找出来？从 Merkle Tree 到 Cursor",children:[{level:2,title:"一、Merkle Tree 是什么？",children:[]},{level:2,title:"二、它解决了什么问题？",children:[]},{level:2,title:"三、Merkle Tree 的核心原理",children:[]},{level:2,title:"四、它如何发现数据变化？",children:[]},{level:2,title:"五、Merkle Proof：如何证明某条数据存在？",children:[]},{level:2,title:"六、Merkle Tree 有什么局限性？",children:[]},{level:2,title:"七、Merkle Tree 的典型应用",children:[]},{level:2,title:"八、重点：Cursor 为什么使用 Merkle Tree？",children:[{level:3,title:"进一步优化：Embedding Cache",children:[]}]},{level:2,title:"九、AI 时代，重要性凸显",children:[]}]}];export{x as attributes,F as html,E as nestedHeaders};
