const x={},F=`<h1 id="&#x7EC3;&#x4E60;&#x518C;&#x505A;&#x5F97;&#x66F4;&#x5DEE;&#xFF0C;&#x8003;&#x8BD5;&#x53CD;&#x800C;&#x66F4;&#x597D;&#xFF1A;&#x5C0F;&#x7C73; MiMo &#x7684;&#x4E00;&#x4E2A;&#x53CD;&#x5E38;&#x53D1;&#x73B0;"><a href="#&#x7EC3;&#x4E60;&#x518C;&#x505A;&#x5F97;&#x66F4;&#x5DEE;&#xFF0C;&#x8003;&#x8BD5;&#x53CD;&#x800C;&#x66F4;&#x597D;&#xFF1A;&#x5C0F;&#x7C73; MiMo &#x7684;&#x4E00;&#x4E2A;&#x53CD;&#x5E38;&#x53D1;&#x73B0;"></a>&#x7EC3;&#x4E60;&#x518C;&#x505A;&#x5F97;&#x66F4;&#x5DEE;&#xFF0C;&#x8003;&#x8BD5;&#x53CD;&#x800C;&#x66F4;&#x597D;&#xFF1A;&#x5C0F;&#x7C73; MiMo &#x7684;&#x4E00;&#x4E2A;&#x53CD;&#x5E38;&#x53D1;&#x73B0;</h1>
<p>&#x8FC7;&#x53BB;&#x51E0;&#x5E74;&#xFF0C;&#x5927;&#x6A21;&#x578B;&#x80FD;&#x529B;&#x7684;&#x63D0;&#x5347;&#xFF0C;&#x5F88;&#x5927;&#x7A0B;&#x5EA6;&#x4E0A;&#x4F9D;&#x8D56;&#x6A21;&#x578B;&#x89C4;&#x6A21;&#x7684;&#x589E;&#x957F;&#xFF1A;&#x66F4;&#x591A;&#x53C2;&#x6570;&#x3001;&#x66F4;&#x591A;&#x6570;&#x636E;&#x3001;&#x66F4;&#x5927;&#x7684;&#x8BA1;&#x7B97;&#x91CF;&#x3002;</p>
<p>&#x4F46;&#x6A21;&#x578B;&#x53D8;&#x5927;&#xFF0C;&#x91CC;&#x9762;&#x589E;&#x52A0;&#x7684;&#x6BCF;&#x4E00;&#x4EFD;&#x53C2;&#x6570;&#xFF0C;&#x662F;&#x5426;&#x90FD;&#x80FD;&#x5E26;&#x6765;&#x540C;&#x6837;&#x7684;&#x6536;&#x76CA;&#xFF1F;</p>
<p>&#x6709;&#x6CA1;&#x6709;&#x529E;&#x6CD5;&#x4E0D;&#x6025;&#x7740;&#x589E;&#x52A0;&#x53C2;&#x6570;&#xFF0C;&#x800C;&#x662F;&#x8BA9;&#x5DF2;&#x6709;&#x53C2;&#x6570;&#x53D1;&#x6325;&#x66F4;&#x5927;&#x7684;&#x4F5C;&#x7528;&#xFF0C;&#x7269;&#x5C3D;&#x5176;&#x7528;&#xFF1F;</p>
<p>&#x5C0F;&#x7C73; MiMiMo &#x7684;&#x5C1D;&#x8BD5;&#xFF1A;<strong>&#x8BA9;&#x6A21;&#x578B;&#x7684;&#x4E00;&#x90E8;&#x5206;&#x91CD;&#x590D;&#x8BA1;&#x7B97;&#x4E24;&#x904D;&#xFF0C;&#x4F46;&#x7B2C;&#x4E8C;&#x904D;&#x4E0D;&#x9700;&#x8981;&#x5B8C;&#x6574;&#x590D;&#x5236;&#x4E00;&#x5957;&#x53C2;&#x6570;&#x3002;</strong></p>
<p>&#x5B83;&#x91C7;&#x7528;&#x4E86;&#x4E00;&#x79CD;&#x53EB; Loop Transformer &#x7684;&#x67B6;&#x6784;&#x8BBE;&#x8BA1;&#x3002;&#x6838;&#x5FC3;&#x601D;&#x8DEF;&#xFF1A;&#x4E24;&#x904D;&#x8BA1;&#x7B97;&#x4F7F;&#x7528;&#x72EC;&#x7ACB;&#x7684; Attention&#x3001;Router &#x548C; Norm&#xFF0C;&#x4F46;&#x5171;&#x4EAB;&#x771F;&#x6B63;&#x8D1F;&#x8D23;&#x4E13;&#x5BB6;&#x8BA1;&#x7B97;&#x7684; Experts&#x3002;</p>
<p>&#x8FD9;&#x6837;&#xFF0C;&#x6A21;&#x578B;&#x589E;&#x52A0;&#x4E86;&#x8BA1;&#x7B97;&#x6DF1;&#x5EA6;&#xFF0C;&#x53C2;&#x6570;&#x91CF;&#x5374;&#x53EA;&#x589E;&#x52A0;&#x4E86;&#x7EA6; 0.74%&#x3002;</p>
<p>&#x5B83;&#x662F;&#x600E;&#x4E48;&#x505A;&#x5230;&#x7684;&#xFF0C;&#x8FD9;&#x79CD;&#x53C2;&#x6570;&#x5171;&#x4EAB;&#x53C8;&#x5E26;&#x6765;&#x4E86;&#x4EC0;&#x4E48;&#x5F71;&#x54CD;&#xFF1F;</p>
<h2 id="&#x4E00;&#x3001;&#x4E3A;&#x4EC0;&#x4E48;&#x8981;&#x8BA9;&#x6A21;&#x578B;&#x91CD;&#x590D;&#x8BA1;&#x7B97;&#xFF1F;"><a href="#&#x4E00;&#x3001;&#x4E3A;&#x4EC0;&#x4E48;&#x8981;&#x8BA9;&#x6A21;&#x578B;&#x91CD;&#x590D;&#x8BA1;&#x7B97;&#xFF1F;"></a>&#x4E00;&#x3001;&#x4E3A;&#x4EC0;&#x4E48;&#x8981;&#x8BA9;&#x6A21;&#x578B;&#x91CD;&#x590D;&#x8BA1;&#x7B97;&#xFF1F;</h2>
<p>&#x5148;&#x770B;&#x666E;&#x901A; Transformer &#x7684;&#x5DE5;&#x4F5C;&#x65B9;&#x5F0F;&#x3002;</p>
<p>&#x6211;&#x4EEC;&#x53EF;&#x4EE5;&#x628A;&#x5B83;&#x60F3;&#x8C61;&#x6210;&#x4E00;&#x6761;&#x6D41;&#x6C34;&#x7EBF;&#xFF1A;</p>
<pre><code class="language-text">&#x8F93;&#x5165;
 &#x2193;
&#x7B2C; 1 &#x5C42;
 &#x2193;
&#x7B2C; 2 &#x5C42;
 &#x2193;
&#x7B2C; 3 &#x5C42;
 &#x2193;
 ...
 &#x2193;
&#x7B2C; N &#x5C42;
 &#x2193;
&#x8F93;&#x51FA;
</code></pre>
<p>&#x6BCF;&#x4E00;&#x5C42;&#x63A5;&#x6536;&#x4E0A;&#x4E00;&#x5C42;&#x7684;&#x7ED3;&#x679C;&#xFF0C;&#x8FDB;&#x884C;&#x8BA1;&#x7B97;&#xFF0C;&#x518D;&#x4F20;&#x9012;&#x7ED9;&#x4E0B;&#x4E00;&#x5C42;&#x3002;&#x968F;&#x7740;&#x5C42;&#x6570;&#x589E;&#x52A0;&#xFF0C;&#x6A21;&#x578B;&#x80FD;&#x591F;&#x9010;&#x6B65;&#x52A0;&#x5DE5;&#x4FE1;&#x606F;&#xFF0C;&#x5F62;&#x6210;&#x66F4;&#x590D;&#x6742;&#x7684;&#x8868;&#x793A;&#x3002;</p>
<p>&#x4F20;&#x7EDF;&#x65B9;&#x6CD5;&#x901A;&#x5E38;&#x662F;&#x589E;&#x52A0;&#x5C42;&#x6570;&#xFF0C;&#x4F7F;&#x5F97;&#x6A21;&#x578B;&#x62E5;&#x6709;&#x66F4;&#x6DF1;&#x7684;&#x8BA1;&#x7B97;&#x80FD;&#x529B;&#xFF0C;&#x800C;&#x65B0;&#x589E;&#x5C42;&#x5F80;&#x5F80;&#x4E5F;&#x610F;&#x5473;&#x7740;&#x65B0;&#x589E;&#x53C2;&#x6570;&#x3002;</p>
<p>Loop Transformer &#x63D0;&#x4F9B;&#x4E86;&#x53E6;&#x4E00;&#x79CD;&#x601D;&#x8DEF;&#xFF1A;&#x4E0D;&#x5FC5;&#x589E;&#x52A0;&#x4E00;&#x6574;&#x5957;&#x65B0;&#x5C42;&#xFF0C;&#x800C;&#x662F;&#x8BA9;&#x5DF2;&#x6709;&#x7684;&#x4E00;&#x90E8;&#x5206;&#x5C42;&#x91CD;&#x590D;&#x6267;&#x884C;&#x3002;</p>
<p>&#x4F8B;&#x5982;&#xFF0C;MiMiMo &#x8BA9;&#x5176;&#x4E2D; 22 &#x5C42;&#x6267;&#x884C;&#x4E24;&#x904D;&#xFF1A;</p>
<pre><code class="language-text">&#x666E;&#x901A; Transformer&#xFF1A;

&#x8F93;&#x5165;
 &#x2193;
&#x7B2C; 1&#xFF5E;22 &#x5C42;
 &#x2193;
&#x540E;&#x7EED;&#x5C42;
 &#x2193;
&#x8F93;&#x51FA;


Loop Transformer&#xFF1A;

&#x8F93;&#x5165;
 &#x2193;
&#x7B2C; 1&#xFF5E;22 &#x5C42;&#xFF08;&#x7B2C;&#x4E00;&#x904D;&#xFF09;
 &#x2193;
&#x7B2C; 1&#xFF5E;22 &#x5C42;&#xFF08;&#x7B2C;&#x4E8C;&#x904D;&#xFF09;
 &#x2193;
&#x540E;&#x7EED;&#x5C42;
 &#x2193;
&#x8F93;&#x51FA;
</code></pre>
<p>&#x7B2C;&#x4E8C;&#x904D;&#x5E76;&#x4E0D;&#x662F;&#x91CD;&#x65B0;&#x5904;&#x7406;&#x539F;&#x59CB;&#x8F93;&#x5165;&#xFF0C;&#x800C;&#x662F;&#x63A5;&#x7740;&#x7B2C;&#x4E00;&#x904D;&#x4EA7;&#x751F;&#x7684;&#x4E2D;&#x95F4;&#x7ED3;&#x679C;&#x7EE7;&#x7EED;&#x8BA1;&#x7B97;&#x3002;</p>
<p>&#x56E0;&#x6B64;&#xFF0C;&#x6A21;&#x578B;&#x83B7;&#x5F97;&#x4E86;&#x989D;&#x5916;&#x7684;&#x8BA1;&#x7B97;&#x6DF1;&#x5EA6;&#x3002;&#x63A5;&#x4E0B;&#x6765;&#x7684;&#x5173;&#x952E;&#x95EE;&#x9898;&#x662F;&#xFF1A;&#x7B2C;&#x4E8C;&#x904D;&#x662F;&#x5426;&#x9700;&#x8981;&#x4E00;&#x6574;&#x5957;&#x65B0;&#x7684;&#x53C2;&#x6570;&#xFF1F;</p>
<h2 id="&#x4E8C;&#x3001;MiMiMo &#x7684;&#x5173;&#x952E;&#x8BBE;&#x8BA1;&#xFF1A;&#x4E0D;&#x662F;&#x5168;&#x90E8;&#x5171;&#x4EAB;&#xFF0C;&#x800C;&#x662F;&#x9009;&#x62E9;&#x6027;&#x5171;&#x4EAB;"><a href="#&#x4E8C;&#x3001;MiMiMo &#x7684;&#x5173;&#x952E;&#x8BBE;&#x8BA1;&#xFF1A;&#x4E0D;&#x662F;&#x5168;&#x90E8;&#x5171;&#x4EAB;&#xFF0C;&#x800C;&#x662F;&#x9009;&#x62E9;&#x6027;&#x5171;&#x4EAB;"></a>&#x4E8C;&#x3001;MiMiMo &#x7684;&#x5173;&#x952E;&#x8BBE;&#x8BA1;&#xFF1A;&#x4E0D;&#x662F;&#x5168;&#x90E8;&#x5171;&#x4EAB;&#xFF0C;&#x800C;&#x662F;&#x9009;&#x62E9;&#x6027;&#x5171;&#x4EAB;</h2>
<p>&#x5982;&#x679C;&#x7B2C;&#x4E8C;&#x904D;&#x5B8C;&#x6574;&#x590D;&#x5236;&#x7B2C;&#x4E00;&#x904D;&#x7684;&#x53C2;&#x6570;&#xFF0C;&#x867D;&#x7136;&#x53EF;&#x4EE5;&#x589E;&#x52A0;&#x8BA1;&#x7B97;&#x6DF1;&#x5EA6;&#xFF0C;&#x4F46;&#x53C2;&#x6570;&#x91CF;&#x4E5F;&#x4F1A;&#x660E;&#x663E;&#x589E;&#x957F;&#x3002;</p>
<p>&#x5982;&#x679C;&#x4E24;&#x904D;&#x5B8C;&#x5168;&#x4F7F;&#x7528;&#x540C;&#x4E00;&#x5957;&#x53C2;&#x6570;&#xFF0C;&#x5219;&#x53EF;&#x80FD;&#x9650;&#x5236;&#x6A21;&#x578B;&#x7684;&#x8868;&#x8FBE;&#x80FD;&#x529B;&#xFF1A;&#x4E24;&#x904D;&#x8BA1;&#x7B97;&#x9762;&#x5BF9;&#x7684;&#x662F;&#x4E0D;&#x540C;&#x7684;&#x4E2D;&#x95F4;&#x72B6;&#x6001;&#xFF0C;&#x5374;&#x5FC5;&#x987B;&#x4F7F;&#x7528;&#x76F8;&#x540C;&#x7684;&#x8BA1;&#x7B97;&#x6A21;&#x5757;&#x3002;&#xFF08;&#x5DE6;&#x53F3;&#x4E92;&#x640F;&#xFF09;</p>
<p>MiMiMo &#x9009;&#x62E9;&#x4E86;&#x6298;&#x4E2D;&#x7684;&#x65B9;&#x6848;&#xFF1A;<strong>&#x90E8;&#x5206;&#x6A21;&#x5757;&#x72EC;&#x7ACB;&#xFF0C;&#x90E8;&#x5206;&#x6A21;&#x5757;&#x5171;&#x4EAB;&#x3002;</strong></p>
<p>&#x8FD9;&#x6D89;&#x53CA; MoE&#xFF08;Mixture of Experts&#xFF0C;&#x4E13;&#x5BB6;&#x6DF7;&#x5408;&#x6A21;&#x578B;&#xFF09;&#x67B6;&#x6784;&#x4E2D;&#x7684;&#x4E24;&#x4E2A;&#x5173;&#x952E;&#x7EC4;&#x4EF6;&#x3002;</p>
<pre><code class="language-text">&#x8F93;&#x5165;
 &#x2193;
Router&#xFF1A;&#x9009;&#x62E9;&#x4E13;&#x5BB6;
 &#x2193;
Experts&#xFF1A;&#x6267;&#x884C;&#x8BA1;&#x7B97;
 &#x2193;
&#x8F93;&#x51FA;
</code></pre>
<p>Router &#x8D1F;&#x8D23;&#x51B3;&#x5B9A;&#x5F53;&#x524D;&#x8F93;&#x5165;&#x5E94;&#x8BE5;&#x4EA4;&#x7ED9;&#x54EA;&#x4E9B;&#x4E13;&#x5BB6;&#x5904;&#x7406;&#xFF1B;Experts &#x5219;&#x662F;&#x88AB;&#x9009;&#x4E2D;&#x540E;&#x6267;&#x884C;&#x8BA1;&#x7B97;&#x7684;&#x4E13;&#x5BB6;&#x7F51;&#x7EDC;&#x3002;</p>
<p>&#x5728; MiMiMo &#x4E2D;&#xFF0C;&#x4E24;&#x904D;&#x8BA1;&#x7B97;&#x7684;&#x53C2;&#x6570;&#x5B89;&#x6392;&#x5982;&#x4E0B;&#xFF1A;</p>
<table>
<thead>
<tr>
<th>&#x6A21;&#x5757;</th>
<th>&#x7B2C;&#x4E00;&#x904D;&#x4E0E;&#x7B2C;&#x4E8C;&#x904D;&#x662F;&#x5426;&#x5171;&#x4EAB;</th>
</tr>
</thead>
<tbody>
<tr>
<td>Attention</td>
<td>&#x4E0D;&#x5171;&#x4EAB;</td>
</tr>
<tr>
<td>Router</td>
<td>&#x4E0D;&#x5171;&#x4EAB;</td>
</tr>
<tr>
<td>Norm</td>
<td>&#x4E0D;&#x5171;&#x4EAB;</td>
</tr>
<tr>
<td>Experts</td>
<td>&#x5171;&#x4EAB;</td>
</tr>
</tbody>
</table>
<p>&#x4E5F;&#x5C31;&#x662F;&#x8BF4;&#xFF0C;&#x4E24;&#x904D;&#x8BA1;&#x7B97;&#x53EF;&#x4EE5;&#x4F7F;&#x7528;&#x4E0D;&#x540C;&#x7684; Attention &#x5904;&#x7406;&#x4FE1;&#x606F;&#x3001;&#x4E0D;&#x540C;&#x7684; Router &#x5206;&#x914D;&#x4E13;&#x5BB6;&#xFF0C;&#x4E5F;&#x53EF;&#x4EE5;&#x5206;&#x522B;&#x8C03;&#x6574;&#x5F52;&#x4E00;&#x5316;&#x65B9;&#x5F0F;&#xFF0C;&#x4F46;&#x6267;&#x884C;&#x4E13;&#x5BB6;&#x8BA1;&#x7B97;&#x7684;&#x7F51;&#x7EDC;&#x4ECD;&#x7136;&#x662F;&#x540C;&#x4E00;&#x5957;&#x3002;</p>
<p>&#x4E3A;&#x4EC0;&#x4E48;&#x8FD9;&#x6837;&#x5B89;&#x6392;&#xFF1F;</p>
<p>&#x56E0;&#x4E3A;&#x7ECF;&#x8FC7;&#x7B2C;&#x4E00;&#x904D;&#x8BA1;&#x7B97;&#x540E;&#xFF0C;&#x6A21;&#x578B;&#x7684;&#x4E2D;&#x95F4;&#x72B6;&#x6001;&#x5DF2;&#x7ECF;&#x53D1;&#x751F;&#x53D8;&#x5316;&#x3002;&#x7B2C;&#x4E8C;&#x904D;&#x9700;&#x8981;&#x6839;&#x636E;&#x65B0;&#x7684;&#x72B6;&#x6001;&#x91CD;&#x65B0;&#x5904;&#x7406;&#x4FE1;&#x606F;&#x3001;&#x9009;&#x62E9;&#x4E13;&#x5BB6;&#xFF0C;&#x56E0;&#x6B64;&#x4FDD;&#x7559; Attention&#x3001;Router &#x548C; Norm &#x7684;&#x72EC;&#x7ACB;&#x6027;&#xFF0C;&#x6709;&#x5229;&#x4E8E;&#x4E0D;&#x540C;&#x8BA1;&#x7B97;&#x9636;&#x6BB5;&#x5206;&#x522B;&#x8C03;&#x6574;&#x81EA;&#x5DF1;&#x7684;&#x5904;&#x7406;&#x65B9;&#x5F0F;&#x3002;</p>
<p>&#x800C; Experts &#x901A;&#x5E38;&#x5360;&#x636E; MoE &#x6A21;&#x578B;&#x7684;&#x5927;&#x91CF;&#x53C2;&#x6570;&#x3002;&#x5982;&#x679C;&#x7B2C;&#x4E8C;&#x904D;&#x4E5F;&#x4F7F;&#x7528;&#x72EC;&#x7ACB;&#x7684; Experts&#xFF0C;&#x5C31;&#x4F1A;&#x5E26;&#x6765;&#x66F4;&#x5927;&#x7684;&#x53C2;&#x6570;&#x5F00;&#x9500;&#x3002;&#xFF08;&#x540E;&#x9762;&#x4F1A;&#x63D0;&#x5230;&#x5171;&#x4EAB; Experts &#x53CD;&#x800C;&#x5E26;&#x6765;&#x4E86;&#x6536;&#x76CA;&#xFF09;</p>
<p>MiMiMo &#x56E0;&#x6B64;&#x9009;&#x62E9;&#x8BA9; Experts &#x5171;&#x4EAB;&#xFF0C;&#x5728;&#x4FDD;&#x7559;&#x8BA1;&#x7B97;&#x9636;&#x6BB5;&#x7075;&#x6D3B;&#x6027;&#x7684;&#x540C;&#x65F6;&#x63A7;&#x5236;&#x53C2;&#x6570;&#x589E;&#x957F;&#x3002;</p>
<h2 id="&#x4E09;&#x3001;&#x53EA;&#x589E;&#x52A0; 0.74% &#x53C2;&#x6570;&#xFF0C;&#x662F;&#x600E;&#x4E48;&#x505A;&#x5230;&#x7684;&#xFF1F;"><a href="#&#x4E09;&#x3001;&#x53EA;&#x589E;&#x52A0; 0.74% &#x53C2;&#x6570;&#xFF0C;&#x662F;&#x600E;&#x4E48;&#x505A;&#x5230;&#x7684;&#xFF1F;"></a>&#x4E09;&#x3001;&#x53EA;&#x589E;&#x52A0; 0.74% &#x53C2;&#x6570;&#xFF0C;&#x662F;&#x600E;&#x4E48;&#x505A;&#x5230;&#x7684;&#xFF1F;</h2>
<p>&#x8BBA;&#x6587;&#x4E2D;&#x7EA6; 700B &#x53C2;&#x6570;&#x7684;&#x6A21;&#x578B;&#xFF0C;&#x5728;&#x5F15;&#x5165;&#x7B2C;&#x4E8C;&#x904D;&#x8BA1;&#x7B97;&#x540E;&#xFF0C;&#x65B0;&#x589E;&#x53C2;&#x6570;&#x53EA;&#x6709;&#x7EA6; 0.74%&#x3002;</p>
<p>&#x539F;&#x56E0;&#x5C31;&#x5728;&#x4E8E;&#x4E0A;&#x4E00;&#x8282;&#x63D0;&#x5230;&#x7684;&#x53C2;&#x6570;&#x5B89;&#x6392;&#xFF1A;MiMiMo &#x6CA1;&#x6709;&#x4E3A;&#x7B2C;&#x4E8C;&#x904D;&#x590D;&#x5236;&#x4E00;&#x6574;&#x5957;&#x4E13;&#x5BB6;&#x7F51;&#x7EDC;&#xFF0C;&#x800C;&#x662F;&#x8BA9;&#x4E24;&#x904D;&#x5171;&#x4EAB; Experts&#xFF0C;&#x53EA;&#x4E3A;&#x5176;&#x4ED6;&#x6A21;&#x5757;&#x4FDD;&#x7559;&#x72EC;&#x7ACB;&#x53C2;&#x6570;&#x3002;</p>
<p>&#x53EF;&#x4EE5;&#x5BF9;&#x6BD4;&#x4E09;&#x79CD;&#x8BBE;&#x8BA1;&#xFF1A;</p>
<table>
<thead>
<tr>
<th>&#x8BBE;&#x8BA1;&#x65B9;&#x6848;</th>
<th>&#x7B2C;&#x4E8C;&#x904D;&#x7684; Experts</th>
<th>&#x53C2;&#x6570;&#x589E;&#x52A0;</th>
</tr>
</thead>
<tbody>
<tr>
<td>Depth Upcycling</td>
<td>&#x4F7F;&#x7528;&#x72EC;&#x7ACB;&#x7684;&#x4E00;&#x5957;</td>
<td>&#x7EA6; 38%</td>
</tr>
<tr>
<td>&#x5B8C;&#x5168;&#x5171;&#x4EAB;</td>
<td>&#x4E0E;&#x7B2C;&#x4E00;&#x904D;&#x5171;&#x4EAB;</td>
<td>&#x53C2;&#x6570;&#x589E;&#x5E45;&#x66F4;&#x5C0F;&#xFF0C;&#x4F46;&#x6240;&#x6709;&#x76F8;&#x5173;&#x6A21;&#x5757;&#x90FD;&#x53D7;&#x5230;&#x5171;&#x4EAB;&#x7EA6;&#x675F;</td>
</tr>
<tr>
<td>MiMiMo</td>
<td>&#x4E0E;&#x7B2C;&#x4E00;&#x904D;&#x5171;&#x4EAB;&#xFF0C;&#x5176;&#x4ED6;&#x6A21;&#x5757;&#x72EC;&#x7ACB;</td>
<td>&#x7EA6; 0.74%</td>
</tr>
</tbody>
</table>
<p>&#x8FD9;&#x91CC;&#x9700;&#x8981;&#x533A;&#x5206;&#x53C2;&#x6570;&#x91CF;&#x548C;&#x8BA1;&#x7B97;&#x91CF;&#x3002;</p>
<p><strong>&#x53C2;&#x6570;&#x589E;&#x52A0; 0.74%&#xFF0C;&#x4E0D;&#x4EE3;&#x8868;&#x8BA1;&#x7B97;&#x91CF;&#x4E5F;&#x53EA;&#x589E;&#x52A0; 0.74%&#x3002;</strong></p>
<p>&#x88AB;&#x5FAA;&#x73AF;&#x7684; 22 &#x5C42;&#x4ECD;&#x7136;&#x9700;&#x8981;&#x6267;&#x884C;&#x4E24;&#x904D;&#xFF0C;&#x56E0;&#x6B64;&#x8BA1;&#x7B97;&#x5F00;&#x9500;&#x4F1A;&#x589E;&#x52A0;&#x3002;MiMiMo &#x4F18;&#x5316;&#x7684;&#x662F;&#x53C2;&#x6570;&#x6548;&#x7387;&#xFF0C;&#x800C;&#x4E0D;&#x662F;&#x6D88;&#x9664;&#x989D;&#x5916;&#x8BA1;&#x7B97;&#x3002;</p>
<h2 id="&#x56DB;&#x3001;&#x5B9E;&#x9A8C;&#x7ED3;&#x679C;&#xFF1A;&#x8BAD;&#x7EC3;&#x8868;&#x73B0;&#x7A0D;&#x5F31;&#xFF0C;&#x9A8C;&#x8BC1;&#x8868;&#x73B0;&#x53CD;&#x800C;&#x66F4;&#x597D;"><a href="#&#x56DB;&#x3001;&#x5B9E;&#x9A8C;&#x7ED3;&#x679C;&#xFF1A;&#x8BAD;&#x7EC3;&#x8868;&#x73B0;&#x7A0D;&#x5F31;&#xFF0C;&#x9A8C;&#x8BC1;&#x8868;&#x73B0;&#x53CD;&#x800C;&#x66F4;&#x597D;"></a>&#x56DB;&#x3001;&#x5B9E;&#x9A8C;&#x7ED3;&#x679C;&#xFF1A;&#x8BAD;&#x7EC3;&#x8868;&#x73B0;&#x7A0D;&#x5F31;&#xFF0C;&#x9A8C;&#x8BC1;&#x8868;&#x73B0;&#x53CD;&#x800C;&#x66F4;&#x597D;</h2>
<p>&#x67B6;&#x6784;&#x8BBE;&#x8BA1;&#x6700;&#x7EC8;&#x8FD8;&#x662F;&#x8981;&#x770B;&#x5B9E;&#x9A8C;&#x3002;</p>
<p>MiMiMo &#x8BBA;&#x6587;&#x4E2D;&#x6709;&#x4E00;&#x7EC4;&#x4F7F;&#x7528;&#x91CD;&#x590D;&#x6570;&#x636E;&#x8FDB;&#x884C;&#x5FAE;&#x8C03;&#x7684;&#x5B9E;&#x9A8C;&#xFF0C;&#x666E;&#x901A;&#x6A21;&#x578B;&#x548C; MiMiMo &#x7684;&#x8868;&#x73B0;&#x5982;&#x4E0B;&#xFF1A;</p>
<table>
<thead>
<tr>
<th>&#x6307;&#x6807;</th>
<th>&#x666E;&#x901A;&#x6A21;&#x578B;</th>
<th>MiMiMo</th>
</tr>
</thead>
<tbody>
<tr>
<td>&#x8BAD;&#x7EC3; Loss</td>
<td>0.333</td>
<td>0.347</td>
</tr>
<tr>
<td>&#x9A8C;&#x8BC1; Loss</td>
<td>0.643</td>
<td>0.571</td>
</tr>
</tbody>
</table>
<p>Loss &#x8D8A;&#x4F4E;&#x8D8A;&#x597D;&#x3002;</p>
<p>&#x8BAD;&#x7EC3; Loss &#x8861;&#x91CF;&#x6A21;&#x578B;&#x5728;&#x8BAD;&#x7EC3;&#x6570;&#x636E;&#x4E0A;&#x7684;&#x9884;&#x6D4B;&#x635F;&#x5931;&#xFF0C;&#x9A8C;&#x8BC1; Loss &#x5219;&#x8861;&#x91CF;&#x6A21;&#x578B;&#x5728;&#x672A;&#x53C2;&#x4E0E;&#x8BAD;&#x7EC3;&#x7684;&#x9A8C;&#x8BC1;&#x6570;&#x636E;&#x96C6;&#x4E0A;&#x7684;&#x9884;&#x6D4B;&#x635F;&#x5931;&#x3002;</p>
<p>&#x7ED3;&#x679C;&#x5F88;&#x6709;&#x610F;&#x601D;&#xFF1A;</p>
<ul>
<li>&#x8BAD;&#x7EC3; Loss&#xFF1A;MiMiMo &#x7565;&#x9AD8;&#xFF0C;&#x8BF4;&#x660E;&#x5B83;&#x5728;&#x8BAD;&#x7EC3;&#x6570;&#x636E;&#x4E0A;&#x7684;&#x62DF;&#x5408;&#x7A0B;&#x5EA6;&#x7A0D;&#x5F31;&#x3002;</li>
<li>&#x9A8C;&#x8BC1; Loss&#xFF1A;MiMiMo &#x66F4;&#x4F4E;&#xFF0C;&#x8BF4;&#x660E;&#x5B83;&#x5728;&#x672A;&#x89C1;&#x8FC7;&#x7684;&#x9A8C;&#x8BC1;&#x8F68;&#x8FF9;&#x4E0A;&#x8868;&#x73B0;&#x66F4;&#x597D;&#x3002;</li>
</ul>
<p>MiMiMo &#x7684;&#x9A8C;&#x8BC1; Loss &#x6BD4;&#x666E;&#x901A;&#x6A21;&#x578B;&#x4F4E;&#x4E86;&#x7EA6; 11.2%&#x3002;</p>
<p>&#x8FD9;&#x8BF4;&#x660E;&#xFF0C;&#x5728;&#x8FD9;&#x7EC4;&#x5B9E;&#x9A8C;&#x4E2D;&#xFF0C;MiMiMo &#x53D6;&#x5F97;&#x4E86;&#x66F4;&#x597D;&#x7684;&#x6CDB;&#x5316;&#x8868;&#x73B0;&#x3002;</p>
<p>&#x8BBA;&#x6587;&#x8FD8;&#x89C2;&#x5BDF;&#x5230;&#xFF0C;&#x968F;&#x7740;&#x8BAD;&#x7EC3;&#x6570;&#x636E;&#x91CD;&#x590D;&#x4F7F;&#x7528;&#x7A0B;&#x5EA6;&#x589E;&#x52A0;&#xFF0C;MiMiMo &#x76F8;&#x5BF9;&#x666E;&#x901A;&#x6A21;&#x578B;&#x7684;&#x9A8C;&#x8BC1;&#x8868;&#x73B0;&#x4F18;&#x52BF;&#x4E5F;&#x9010;&#x6E10;&#x6269;&#x5927;&#x3002;</p>
<p>&#x4E3A;&#x4EC0;&#x4E48;&#x4F1A;&#x51FA;&#x73B0;&#x8FD9;&#x79CD;&#x73B0;&#x8C61;&#xFF1F;&#x4E00;&#x4E2A;&#x91CD;&#x8981;&#x7EBF;&#x7D22;&#xFF0C;&#x53EF;&#x80FD;&#x5C31;&#x5728;&#x4E24;&#x904D;&#x8BA1;&#x7B97;&#x5171;&#x4EAB;&#x7684; Experts &#x4E0A;&#x3002;</p>
<h2 id="&#x4E94;&#x3001;&#x5171;&#x4EAB; Experts &#x5E26;&#x6765;&#x7684;&#x989D;&#x5916;&#x6536;&#x76CA;&#xFF1A;&#x7ED3;&#x6784;&#x6027;&#x81EA;&#x6B63;&#x5219;&#x5316;"><a href="#&#x4E94;&#x3001;&#x5171;&#x4EAB; Experts &#x5E26;&#x6765;&#x7684;&#x989D;&#x5916;&#x6536;&#x76CA;&#xFF1A;&#x7ED3;&#x6784;&#x6027;&#x81EA;&#x6B63;&#x5219;&#x5316;"></a>&#x4E94;&#x3001;&#x5171;&#x4EAB; Experts &#x5E26;&#x6765;&#x7684;&#x989D;&#x5916;&#x6536;&#x76CA;&#xFF1A;&#x7ED3;&#x6784;&#x6027;&#x81EA;&#x6B63;&#x5219;&#x5316;</h2>
<p>&#x56DE;&#x5230; MiMiMo &#x7684;&#x8BBE;&#x8BA1;&#xFF1A;&#x7B2C;&#x4E00;&#x904D;&#x548C;&#x7B2C;&#x4E8C;&#x904D;&#x9762;&#x5BF9;&#x4E0D;&#x540C;&#x7684;&#x4E2D;&#x95F4;&#x72B6;&#x6001;&#xFF0C;&#x4F46;&#x4F7F;&#x7528;&#x7684;&#x662F;&#x540C;&#x4E00;&#x5957; Experts &#x53C2;&#x6570;&#x3002;</p>
<p>&#x8FD9;&#x610F;&#x5473;&#x7740;&#xFF0C;&#x4E13;&#x5BB6;&#x7F51;&#x7EDC;&#x4E0D;&#x80FD;&#x50CF;&#x4E24;&#x5957;&#x5B8C;&#x5168;&#x72EC;&#x7ACB;&#x7684;&#x53C2;&#x6570;&#x90A3;&#x6837;&#xFF0C;&#x5206;&#x522B;&#x9488;&#x5BF9;&#x4E24;&#x4E2A;&#x8BA1;&#x7B97;&#x9636;&#x6BB5;&#x81EA;&#x7531;&#x8C03;&#x6574;&#x3002;</p>
<p>&#x5B83;&#x5FC5;&#x987B;&#x627E;&#x5230;&#x4E00;&#x79CD;&#x80FD;&#x591F;&#x540C;&#x65F6;&#x9002;&#x5E94;&#x4E24;&#x904D;&#x8BA1;&#x7B97;&#x7684;&#x5904;&#x7406;&#x65B9;&#x5F0F;&#x3002;</p>
<p>&#x8FD9;&#x79CD;&#x53C2;&#x6570;&#x5171;&#x4EAB;&#x9650;&#x5236;&#x4E86;&#x6A21;&#x578B;&#x7684;&#x90E8;&#x5206;&#x81EA;&#x7531;&#x5EA6;&#xFF0C;&#x53EF;&#x80FD;&#x51CF;&#x5C11;&#x6A21;&#x578B;&#x9488;&#x5BF9;&#x7279;&#x5B9A;&#x8BAD;&#x7EC3;&#x6837;&#x672C;&#x6216;&#x7279;&#x5B9A;&#x8BA1;&#x7B97;&#x9636;&#x6BB5;&#x8FC7;&#x5EA6;&#x8C03;&#x6574;&#x53C2;&#x6570;&#x7684;&#x7A7A;&#x95F4;&#xFF0C;&#x4ECE;&#x800C;&#x964D;&#x4F4E;&#x8FC7;&#x62DF;&#x5408;&#x98CE;&#x9669;&#x3002;</p>
<p>&#x8FD9;&#x5C31;&#x662F;&#x8BBA;&#x6587;&#x5F3A;&#x8C03;&#x7684;&#x4E00;&#x4E2A;&#x7279;&#x70B9;&#xFF1A;<strong>&#x7ED3;&#x6784;&#x6027;&#x81EA;&#x6B63;&#x5219;&#x5316;&#xFF08;Structural Self-Regularization&#xFF09;&#x3002;</strong></p>
<p>&#x4F20;&#x7EDF;&#x6B63;&#x5219;&#x5316;&#x901A;&#x5E38;&#x901A;&#x8FC7; Weight Decay&#x3001;Dropout &#x7B49;&#x65B9;&#x6CD5;&#x9650;&#x5236;&#x6A21;&#x578B;&#xFF08;&#x5206;&#x522B;&#x662F;&#x5BF9;&#x53C2;&#x6570;&#x65BD;&#x52A0;&#x60E9;&#x7F5A;&#xFF0C;&#x6216;&#x5728;&#x8BAD;&#x7EC3;&#x4E2D;&#x968F;&#x673A;&#x4E22;&#x5F03;&#x90E8;&#x5206;&#x4FE1;&#x606F;&#xFF09;&#x3002;</p>
<p>MiMiMo &#x7684;&#x65B9;&#x5F0F;&#x4E0D;&#x540C;&#xFF1A;&#x5B83;&#x6CA1;&#x6709;&#x989D;&#x5916;&#x589E;&#x52A0;&#x4E00;&#x4E2A;&#x4E13;&#x95E8;&#x7684;&#x6B63;&#x5219;&#x5316;&#x60E9;&#x7F5A;&#x9879;&#xFF0C;&#x800C;&#x662F;&#x901A;&#x8FC7;&#x53C2;&#x6570;&#x5171;&#x4EAB;&#xFF0C;&#x5728;&#x6A21;&#x578B;&#x7ED3;&#x6784;&#x5C42;&#x9762;&#x5F15;&#x5165;&#x7EA6;&#x675F;&#x3002;</p>
<p>&#x8BBA;&#x6587;&#x8FD8;&#x901A;&#x8FC7;&#x4E0E; Depth Upcycling &#x7684;&#x5BF9;&#x6BD4;&#x7814;&#x7A76;&#x4E86;&#x8FD9;&#x4E00;&#x70B9;&#x3002;&#x4E24;&#x79CD;&#x65B9;&#x6848;&#x90FD;&#x589E;&#x52A0;&#x4E86;&#x7B2C;&#x4E8C;&#x904D;&#x8BA1;&#x7B97;&#xFF0C;&#x4F46; Depth Upcycling &#x4E3A;&#x7B2C;&#x4E8C;&#x904D;&#x4F7F;&#x7528;&#x72EC;&#x7ACB;&#x7684;&#x4E13;&#x5BB6;&#x53C2;&#x6570;&#xFF08;MiMiMo &#x5171;&#x4EAB; Experts&#xFF09;&#x3002;</p>
<p>&#x5728;&#x66F4;&#x91CD;&#x5EA6;&#x7684;&#x8BAD;&#x7EC3;&#x5B9E;&#x9A8C;&#x4E2D;&#xFF0C;Depth Upcycling &#x51FA;&#x73B0;&#x4E86;&#x8FC7;&#x62DF;&#x5408;&#xFF0C;&#x800C; MiMiMo &#x7684;&#x6CDB;&#x5316;&#x8868;&#x73B0;&#x66F4;&#x597D;&#x3002;&#x8FD9;&#x4E3A;&#x53C2;&#x6570;&#x5171;&#x4EAB;&#x53EF;&#x80FD;&#x4EA7;&#x751F;&#x6B63;&#x5219;&#x5316;&#x6548;&#x679C;&#x63D0;&#x4F9B;&#x4E86;&#x5B9E;&#x9A8C;&#x652F;&#x6301;&#x3002;</p>
<p>&#x5B83;&#x8BF4;&#x660E;&#x5728; MiMiMo &#x7684;&#x5177;&#x4F53;&#x67B6;&#x6784;&#x548C;&#x5B9E;&#x9A8C;&#x6761;&#x4EF6;&#x4E0B;&#xFF0C;&#x9009;&#x62E9;&#x6027;&#x5171;&#x4EAB;&#x53EF;&#x80FD;&#x540C;&#x65F6;&#x5E26;&#x6765;&#x53C2;&#x6570;&#x6548;&#x7387;&#x548C;&#x6CDB;&#x5316;&#x6536;&#x76CA;&#x3002;</p>
<h2 id="&#x516D;&#x3001;MiMiMo &#x7684;&#x4EF7;&#x503C;&#x4E0E;&#x542F;&#x53D1;"><a href="#&#x516D;&#x3001;MiMiMo &#x7684;&#x4EF7;&#x503C;&#x4E0E;&#x542F;&#x53D1;"></a>&#x516D;&#x3001;MiMiMo &#x7684;&#x4EF7;&#x503C;&#x4E0E;&#x542F;&#x53D1;</h2>
<p>MiMiMo &#x7684;&#x8BBE;&#x8BA1;&#x4F53;&#x73B0;&#x4E86;&#x4E00;&#x4E2A;&#x503C;&#x5F97;&#x5173;&#x6CE8;&#x7684;&#x601D;&#x8DEF;&#xFF1A;<strong>&#x6A21;&#x578B;&#x80FD;&#x529B;&#x4E0D;&#x53EA;&#x53D6;&#x51B3;&#x4E8E;&#x53C2;&#x6570;&#x6709;&#x591A;&#x5C11;&#xFF0C;&#x4E5F;&#x53D6;&#x51B3;&#x4E8E;&#x53C2;&#x6570;&#x5982;&#x4F55;&#x88AB;&#x7EC4;&#x7EC7;&#x548C;&#x4F7F;&#x7528;&#x3002;</strong></p>
<p>&#x5B83;&#x901A;&#x8FC7;&#x5FAA;&#x73AF;&#x6267;&#x884C;&#x90E8;&#x5206;&#x5C42;&#x589E;&#x52A0;&#x8BA1;&#x7B97;&#x6DF1;&#x5EA6;&#xFF0C;&#x518D;&#x901A;&#x8FC7;&#x9009;&#x62E9;&#x6027;&#x5171;&#x4EAB; Experts &#x63A7;&#x5236;&#x53C2;&#x6570;&#x589E;&#x957F;&#x3002;&#x4E0E;&#x6B64;&#x540C;&#x65F6;&#xFF0C;&#x8FD9;&#x79CD;&#x5171;&#x4EAB;&#x8FD8;&#x53EF;&#x80FD;&#x9650;&#x5236;&#x6A21;&#x578B;&#x7684;&#x90E8;&#x5206;&#x81EA;&#x7531;&#x5EA6;&#xFF0C;&#x6539;&#x5584;&#x91CD;&#x590D;&#x6570;&#x636E;&#x8BAD;&#x7EC3;&#x573A;&#x666F;&#x4E0B;&#x7684;&#x6CDB;&#x5316;&#x8868;&#x73B0;&#x3002;</p>
<p>&#x8FC7;&#x53BB;&#x51E0;&#x5E74;&#xFF0C;&#x5927;&#x6A21;&#x578B;&#x884C;&#x4E1A;&#x4E00;&#x76F4;&#x5728;&#x8FFD;&#x6C42;&#x66F4;&#x5927;&#x7684;&#x6A21;&#x578B;&#x3002;&#x4F46; MiMiMo &#x5C55;&#x793A;&#x4E86;&#x53E6;&#x4E00;&#x79CD;&#x53EF;&#x80FD;&#xFF1A;&#x4E0D;&#x53EA;&#x662F;&#x589E;&#x52A0;&#x53C2;&#x6570;&#xFF0C;&#x8FD8;&#x53EF;&#x4EE5;&#x91CD;&#x65B0;&#x8BBE;&#x8BA1;&#x53C2;&#x6570;&#x7684;&#x4F7F;&#x7528;&#x65B9;&#x5F0F;&#xFF0C;&#x8BA9;&#x540C;&#x4E00;&#x5957;&#x53C2;&#x6570;&#x5728;&#x4E0D;&#x540C;&#x8BA1;&#x7B97;&#x9636;&#x6BB5;&#x53D1;&#x6325;&#x4F5C;&#x7528;&#x3002;</p>
<p><strong>&#x53C2;&#x6570;&#x66F4;&#x591A;&#xFF0C;&#x610F;&#x5473;&#x7740;&#x6A21;&#x578B;&#x62E5;&#x6709;&#x66F4;&#x5927;&#x7684;&#x81EA;&#x7531;&#x5EA6;&#xFF1B;&#x800C;&#x5408;&#x7406;&#x7684;&#x5171;&#x4EAB;&#x548C;&#x7EA6;&#x675F;&#xFF0C;&#x4E5F;&#x53EF;&#x80FD;&#x8BA9;&#x6709;&#x9650;&#x7684;&#x53C2;&#x6570;&#x53D1;&#x6325;&#x66F4;&#x5927;&#x7684;&#x4F5C;&#x7528;&#x3002;</strong></p>
`,E=[{level:1,title:"练习册做得更差，考试反而更好：小米 MiMo 的一个反常发现",children:[{level:2,title:"一、为什么要让模型重复计算？",children:[]},{level:2,title:"二、MiMiMo 的关键设计：不是全部共享，而是选择性共享",children:[]},{level:2,title:"三、只增加 0.74% 参数，是怎么做到的？",children:[]},{level:2,title:"四、实验结果：训练表现稍弱，验证表现反而更好",children:[]},{level:2,title:"五、共享 Experts 带来的额外收益：结构性自正则化",children:[]},{level:2,title:"六、MiMiMo 的价值与启发",children:[]}]}];export{x as attributes,F as html,E as nestedHeaders};
