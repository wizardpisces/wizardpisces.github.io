const x={},F=`<!-- 写作锚点
读者收获：能沿着 OID 和对象引用解释 Git 怎样保存、推送并恢复一个已经删除的文件。
核心判断：资源再抽象用已有的底层能力，定义上层可以操作的对象和规则。
如何推进：用同一个 hello.txt 跑完从初始化到推送和克隆的实验，再把 Git 的做法放到 runtime 和 Agent 的例子里看。
-->
<h1 id="&#x8D44;&#x6E90;&#x518D;&#x62BD;&#x8C61;&#xFF1A;Git &#x5982;&#x4F55;&#x628A;&#x6587;&#x4EF6;&#x53D8;&#x6210;&#x53EF;&#x8FFD;&#x6EAF;&#x7684;&#x7248;&#x672C;"><a href="#&#x8D44;&#x6E90;&#x518D;&#x62BD;&#x8C61;&#xFF1A;Git &#x5982;&#x4F55;&#x628A;&#x6587;&#x4EF6;&#x53D8;&#x6210;&#x53EF;&#x8FFD;&#x6EAF;&#x7684;&#x7248;&#x672C;"></a>&#x8D44;&#x6E90;&#x518D;&#x62BD;&#x8C61;&#xFF1A;Git &#x5982;&#x4F55;&#x628A;&#x6587;&#x4EF6;&#x53D8;&#x6210;&#x53EF;&#x8FFD;&#x6EAF;&#x7684;&#x7248;&#x672C;</h1>
<p>&#x6587;&#x4EF6;&#x7CFB;&#x7EDF;&#x53EA;&#x4F1A;&#x8BFB;&#x5199;&#x5B57;&#x8282;&#xFF0C;&#x662F; Git &#x5728;&#x5B83;&#x4E0A;&#x9762;&#x5B9A;&#x4E49;&#x4E86; Blob&#x3001;Tree&#x3001;Commit &#x548C;&#x5F15;&#x7528;&#xFF0C;&#x624D;&#x8BA9;&#x4E00;&#x4E2A;&#x6587;&#x4EF6;&#x53D8;&#x6210;&#x53EF;&#x68C0;&#x51FA;&#x3001;&#x53EF;&#x63A8;&#x9001;&#x3001;&#x53EF;&#x6062;&#x590D;&#x7684;&#x7248;&#x672C;&#x3002;&#x8FD9;&#x7BC7;&#x7528;&#x4E00;&#x4E2A; hello.txt &#x8DD1;&#x5B8C; git init &#x5230; git clone&#xFF0C;&#x8BA9;&#x4F60;&#x770B;&#x6E05;&#x5220;&#x6389;&#x7684;&#x6587;&#x4EF6;&#x4E3A;&#x4EC0;&#x4E48;&#x8FD8;&#x80FD;&#x627E;&#x56DE;&#xFF0C;&#x7406;&#x89E3;&#x8FD9;&#x5957;&#x201C;&#x5E95;&#x5C42;&#x80FD;&#x529B; + &#x4E0A;&#x5C42;&#x5BF9;&#x8C61;&#x201D;&#x7684;&#x8D44;&#x6E90;&#x518D;&#x62BD;&#x8C61;&#x80FD;&#x529B;&#x3002;</p>
<h2 id="&#x4E00;&#x3001;Git &#x7684;&#x6838;&#x5FC3;&#x5BF9;&#x8C61;&#x6A21;&#x578B;"><a href="#&#x4E00;&#x3001;Git &#x7684;&#x6838;&#x5FC3;&#x5BF9;&#x8C61;&#x6A21;&#x578B;"></a>&#x4E00;&#x3001;Git &#x7684;&#x6838;&#x5FC3;&#x5BF9;&#x8C61;&#x6A21;&#x578B;</h2>
<table>
<thead>
<tr>
<th>&#x5BF9;&#x8C61;</th>
<th>&#x4F5C;&#x7528;</th>
</tr>
</thead>
<tbody>
<tr>
<td>Blob</td>
<td>&#x5B58;&#x50A8;&#x6587;&#x4EF6;&#x5185;&#x5BB9;</td>
</tr>
<tr>
<td>Tree</td>
<td>&#x5B58;&#x50A8;&#x76EE;&#x5F55;&#x7ED3;&#x6784;&#x3001;&#x6587;&#x4EF6;&#x540D;&#x3001;&#x6743;&#x9650;&#x548C;&#x5BF9;&#x8C61;&#x5F15;&#x7528;</td>
</tr>
<tr>
<td>Commit</td>
<td>&#x5B58;&#x50A8;&#x4E00;&#x6B21;&#x63D0;&#x4EA4;&#x7684;&#x4FE1;&#x606F;&#xFF0C;&#x5E76;&#x6307;&#x5411;&#x4E00;&#x4E2A; Tree</td>
</tr>
<tr>
<td>Tag</td>
<td>&#x5B58;&#x50A8;&#x6807;&#x7B7E;&#x4FE1;&#x606F;&#xFF0C;&#x53EF;&#x4EE5;&#x6307;&#x5411;&#x5176;&#x4ED6; Git &#x5BF9;&#x8C61;</td>
</tr>
</tbody>
</table>
<p>&#x8FD9;&#x4E2A;&#x4F8B;&#x5B50;&#x4E3B;&#x8981;&#x7528;&#x5230; Blob&#x3001;Tree &#x548C; Commit&#x3002;Commit &#x7528;&#x5BF9;&#x8C61; ID&#xFF08;OID&#xFF0C;Object Identifier&#xFF09;&#x5F15;&#x7528; Tree&#xFF0C;Tree &#x518D;&#x7528; OID &#x5F15;&#x7528; Blob &#x6216;&#x5B50; Tree&#x3002;</p>
<p>&#x8BA1;&#x7B97; OID &#x65F6;&#xFF0C;&#x5BF9;&#x8C61;&#x6309;&#x4E0B;&#x9762;&#x7684;&#x683C;&#x5F0F;&#x7EC4;&#x7EC7;&#x3002;</p>
<pre><code class="language-text">&lt;type&gt; &lt;size&gt;\\0&lt;content&gt;
</code></pre>
<p>Git &#x5BF9;&#x5BF9;&#x8C61;&#x5934;&#x548C;&#x5185;&#x5BB9;&#x4E00;&#x8D77;&#x8BA1;&#x7B97;&#x54C8;&#x5E0C;&#x3002;&#x4EE5;&#x63A5;&#x4E0B;&#x6765;&#x8981;&#x5B58;&#x7684; Blob &#x4E3A;&#x4F8B;&#xFF0C;<code>12</code> &#x662F;&#x5185;&#x5BB9;&#x7684;&#x5B57;&#x8282;&#x6570;&#xFF0C;&#x5305;&#x542B;&#x672B;&#x5C3E;&#x7684;&#x6362;&#x884C;&#x3002;</p>
<pre><code class="language-text">blob 12\\0hello world\\n
</code></pre>
<p>&#x7B97;&#x51FA;&#x7684;&#x54C8;&#x5E0C;&#x5C31;&#x662F; OID&#x3002;&#x5728;&#x4F20;&#x7EDF; SHA-1 &#x4ED3;&#x5E93;&#x4E2D;&#xFF0C;&#x5B83;&#x662F; 40 &#x4F4D;&#x5341;&#x516D;&#x8FDB;&#x5236;&#x5B57;&#x7B26;&#x4E32;&#x3002;</p>
<p>&#x5355;&#x72EC;&#x5B58;&#x653E;&#x7684;&#x5BF9;&#x8C61;&#x53EB; Loose Object&#x3002;Git &#x7528; zlib &#x538B;&#x7F29;&#x540E;&#xFF0C;&#x6309; OID &#x5206;&#x6210;&#x4E24;&#x6BB5;&#x6765;&#x5B9A;&#x8DEF;&#x5F84;&#x3002;</p>
<pre><code class="language-text">.git/objects/&lt;&#x524D;&#x4E24;&#x4F4D;&gt;/&lt;&#x5269;&#x4F59;OID&gt;
</code></pre>
<p>&#x7528;&#x5BF9;&#x8C61;&#x6570;&#x636E;&#x7B97;&#x51FA;&#x7684; ID &#x6765;&#x627E;&#x5BF9;&#x8C61;&#xFF0C;&#x8FD9;&#x53EB;&#x5185;&#x5BB9;&#x5BFB;&#x5740;&#x3002;</p>
<h2 id="&#x4E8C;&#x3001;&#x4ECE; git init &#x5F00;&#x59CB;"><a href="#&#x4E8C;&#x3001;&#x4ECE; git init &#x5F00;&#x59CB;"></a>&#x4E8C;&#x3001;&#x4ECE; git init &#x5F00;&#x59CB;</h2>
<pre><code class="language-bash">mkdir git-demo
<span class="hljs-built_in">cd</span> git-demo
git init -b main <span class="hljs-comment"># &#x521B;&#x5EFA; .git&#xFF0C;&#x521D;&#x59CB;&#x5206;&#x652F;&#x540D;&#x4E3A; main&#xFF0C;&#x5BF9;&#x8C61;&#x5E93;&#x8FD8;&#x662F;&#x7A7A;&#x7684;</span>
ls .git <span class="hljs-comment"># &#x67E5;&#x770B;&#x4ED3;&#x5E93;&#x76EE;&#x5F55;</span>
</code></pre>
<ul>
<li><code>objects</code> &#x7528;&#x4E8E;&#x5B58;&#x50A8; Git &#x5BF9;&#x8C61;&#x3002;</li>
<li><code>refs</code> &#x7528;&#x4E8E;&#x5B58;&#x50A8;&#x5206;&#x652F;&#x3001;&#x6807;&#x7B7E;&#x7B49;&#x5F15;&#x7528;&#x3002;</li>
<li><code>HEAD</code> &#x8868;&#x793A;&#x5F53;&#x524D;&#x68C0;&#x51FA;&#x7684;&#x5206;&#x652F;&#x6216; Commit&#x3002;</li>
<li><code>config</code> &#x4FDD;&#x5B58;&#x4ED3;&#x5E93;&#x914D;&#x7F6E;&#x3002;</li>
</ul>
<h2 id="&#x4E09;&#x3001;&#x7B2C;&#x4E00;&#x6B21; git add&#xFF1A;&#x521B;&#x5EFA; Blob"><a href="#&#x4E09;&#x3001;&#x7B2C;&#x4E00;&#x6B21; git add&#xFF1A;&#x521B;&#x5EFA; Blob"></a>&#x4E09;&#x3001;&#x7B2C;&#x4E00;&#x6B21; git add&#xFF1A;&#x521B;&#x5EFA; Blob</h2>
<pre><code class="language-bash"><span class="hljs-built_in">printf</span> <span class="hljs-string">&apos;hello world\\n&apos;</span> &gt; hello.txt <span class="hljs-comment"># &#x521B;&#x5EFA;&#x6587;&#x4EF6;&#xFF0C;&#x672B;&#x5C3E;&#x5E26;&#x6362;&#x884C;</span>
git add hello.txt <span class="hljs-comment"># &#x8BA1;&#x7B97; OID&#x3001;&#x5199;&#x5165; Blob&#xFF0C;&#x5E76;&#x66F4;&#x65B0;&#x6682;&#x5B58;&#x533A;</span>
</code></pre>
<p>&#x8FD9;&#x6B21;&#x5199;&#x5165;&#x7684; Blob &#x8BB0;&#x4F5C; B1&#x3002;</p>
<pre><code class="language-text">B1 = Blob(&quot;hello world\\n&quot;)
</code></pre>
<pre><code class="language-bash">git hash-object hello.txt <span class="hljs-comment"># &#x67E5;&#x770B; Blob &#x7684; OID</span>
git cat-file -p :hello.txt <span class="hljs-comment"># &#x6309;&#x6682;&#x5B58;&#x533A;&#x8BB0;&#x5F55;&#x8BFB;&#x53D6; Blob&#xFF0C;&#x8F93;&#x51FA; hello world</span>
</code></pre>
<p><strong>Blob &#x53EA;&#x5B58;&#x6587;&#x4EF6;&#x5185;&#x5BB9;&#x3002;</strong> <code>git add</code> &#x8FD8;&#x4F1A;&#x66F4;&#x65B0; Index&#xFF08;&#x6682;&#x5B58;&#x533A;&#xFF09;&#xFF0C;&#x628A;&#x8DEF;&#x5F84;&#x3001;&#x6A21;&#x5F0F;&#x548C; Blob &#x7684; OID &#x8BB0;&#x4E0B;&#x6765;&#xFF0C;&#x4F9B;&#x4E0B;&#x4E00;&#x6B21;&#x63D0;&#x4EA4;&#x4F7F;&#x7528;&#x3002;</p>
<pre><code class="language-text">&#x5DE5;&#x4F5C;&#x533A;&#xFF1A;
hello.txt

Index&#xFF1A;
hello.txt &#x2192; B1

Git Objects&#xFF1A;
B1
</code></pre>
<p>&#x8FD9;&#x65F6;&#x5BF9;&#x8C61;&#x5E93;&#x91CC;&#x53EA;&#x6709; B1&#xFF0C;Tree &#x548C; Commit &#x8981;&#x7B49;&#x63D0;&#x4EA4;&#x65F6;&#x624D;&#x5199;&#x5165;&#x3002;</p>
<h2 id="&#x56DB;&#x3001;&#x7B2C;&#x4E00;&#x6B21; git commit&#xFF1A;&#x521B;&#x5EFA; Tree &#x548C; Commit"><a href="#&#x56DB;&#x3001;&#x7B2C;&#x4E00;&#x6B21; git commit&#xFF1A;&#x521B;&#x5EFA; Tree &#x548C; Commit"></a>&#x56DB;&#x3001;&#x7B2C;&#x4E00;&#x6B21; git commit&#xFF1A;&#x521B;&#x5EFA; Tree &#x548C; Commit</h2>
<pre><code class="language-bash">git commit -m <span class="hljs-string">&quot;first commit&quot;</span>
</code></pre>
<p>Git &#x5148;&#x628A; Index &#x91CC;&#x7684;&#x8BB0;&#x5F55;&#x5199;&#x6210; Tree&#xFF0C;&#x8BB0;&#x4F5C; T1&#x3002;&#x91CC;&#x9762;&#x6709;&#x8FD9;&#x6837;&#x4E00;&#x6761;&#x3002;</p>
<pre><code class="language-text">100644 hello.txt\\0&lt;B1&gt;
</code></pre>
<p>&#x8FD9;&#x6761;&#x8BB0;&#x5F55;&#x628A;&#x6587;&#x4EF6;&#x540D; <code>hello.txt</code>&#x3001;&#x6A21;&#x5F0F; <code>100644</code> &#x548C;&#x5185;&#x5BB9; B1 &#x8FDE;&#x5728;&#x4E00;&#x8D77;&#x3002;&#x63A5;&#x7740; Git &#x5199;&#x51FA; Commit C1&#x3002;</p>
<pre><code class="language-text">tree &lt;T1&gt;
author ...
committer ...

first commit
</code></pre>
<p>&#x7B2C;&#x4E00;&#x6B21;&#x63D0;&#x4EA4;&#x6CA1;&#x6709;&#x7236;&#x63D0;&#x4EA4;&#xFF08;parent&#xFF09;&#x3002;C1 &#x5199;&#x597D;&#x540E;&#xFF0C;<code>main</code> &#x5C31;&#x6307;&#x5411;&#x5B83;&#x3002;</p>
<pre><code class="language-text">main &#x2192; C1
        &#x2514;&#x2500;&#x2500; T1
             &#x2514;&#x2500;&#x2500; hello.txt &#x2192; B1
</code></pre>
<p>&#x4ECE; C1 &#x627E;&#x5230;&#x6839; Tree&#xFF0C;&#x518D;&#x6309;&#x6761;&#x76EE;&#x5F80;&#x4E0B;&#x8BFB;&#xFF0C;&#x9047;&#x5230;&#x6587;&#x4EF6;&#x5C31;&#x53D6; Blob&#xFF0C;&#x9047;&#x5230;&#x5B50;&#x76EE;&#x5F55;&#x5C31;&#x7EE7;&#x7EED;&#x8BFB;&#x5B83;&#x7684; Tree&#x3002;&#x8FD9;&#x6837;&#x5C31;&#x80FD;&#x8FD8;&#x539F;&#x8FD9;&#x6B21;&#x63D0;&#x4EA4;&#x7684;&#x5FEB;&#x7167;&#x3002;</p>
<h2 id="&#x4E94;&#x3001;&#x590D;&#x5236;&#x6587;&#x4EF6;&#xFF1A;&#x76F8;&#x540C;&#x5185;&#x5BB9;&#x53EA;&#x9700;&#x8981;&#x4E00;&#x4E2A; Blob"><a href="#&#x4E94;&#x3001;&#x590D;&#x5236;&#x6587;&#x4EF6;&#xFF1A;&#x76F8;&#x540C;&#x5185;&#x5BB9;&#x53EA;&#x9700;&#x8981;&#x4E00;&#x4E2A; Blob"></a>&#x4E94;&#x3001;&#x590D;&#x5236;&#x6587;&#x4EF6;&#xFF1A;&#x76F8;&#x540C;&#x5185;&#x5BB9;&#x53EA;&#x9700;&#x8981;&#x4E00;&#x4E2A; Blob</h2>
<pre><code class="language-bash">cp hello.txt hello-copy.txt
git add hello-copy.txt
git commit -m <span class="hljs-string">&quot;add copy&quot;</span>
</code></pre>
<p>&#x526F;&#x672C;&#x7684;&#x5B57;&#x8282;&#x548C;&#x539F;&#x6587;&#x4EF6;&#x4E00;&#x6837;&#xFF0C;&#x7B97;&#x51FA;&#x7684;&#x662F;&#x540C;&#x4E00;&#x4E2A; Blob OID&#x3002;&#x4E8E;&#x662F; T2 &#x591A;&#x4E86;&#x4E00;&#x4E2A;&#x6587;&#x4EF6;&#x540D;&#xFF0C;&#x4E24;&#x4E2A;&#x6761;&#x76EE;&#x5171;&#x7528; B1&#x3002;&#x8FD9;&#x5C31;&#x662F; Git &#x7684;&#x5185;&#x5BB9;&#x53BB;&#x91CD;&#x3002;</p>
<pre><code class="language-text">C2
 &#x251C;&#x2500;&#x2500; tree &#x2192; T2
 &#x2502;    &#x251C;&#x2500;&#x2500; hello.txt      &#x2192; B1
 &#x2502;    &#x2514;&#x2500;&#x2500; hello-copy.txt &#x2192; B1
 &#x2514;&#x2500;&#x2500; parent &#x2192; C1
</code></pre>
<h2 id="&#x516D;&#x3001;&#x4FEE;&#x6539;&#x6587;&#x4EF6;&#xFF1A;&#x521B;&#x5EFA;&#x65B0;&#x7684; Blob&#xFF0C;&#x4F46;&#x4FDD;&#x7559;&#x65E7;&#x7248;&#x672C;"><a href="#&#x516D;&#x3001;&#x4FEE;&#x6539;&#x6587;&#x4EF6;&#xFF1A;&#x521B;&#x5EFA;&#x65B0;&#x7684; Blob&#xFF0C;&#x4F46;&#x4FDD;&#x7559;&#x65E7;&#x7248;&#x672C;"></a>&#x516D;&#x3001;&#x4FEE;&#x6539;&#x6587;&#x4EF6;&#xFF1A;&#x521B;&#x5EFA;&#x65B0;&#x7684; Blob&#xFF0C;&#x4F46;&#x4FDD;&#x7559;&#x65E7;&#x7248;&#x672C;</h2>
<pre><code class="language-bash"><span class="hljs-built_in">printf</span> <span class="hljs-string">&apos;hello git\\n&apos;</span> &gt; hello.txt
git add hello.txt
git commit -m <span class="hljs-string">&quot;modify hello&quot;</span>
</code></pre>
<p>Git &#x5BF9;&#x8C61;&#x662F;&#x4E0D;&#x53EF;&#x53D8;&#x7684;&#x3002;&#x65B0;&#x5185;&#x5BB9;&#x7B97;&#x51FA;&#x65B0;&#x7684; OID&#xFF0C;&#x5199;&#x6210; B2&#x3002;</p>
<pre><code class="language-text">B2 = Blob(&quot;hello git\\n&quot;)
</code></pre>
<p>&#x5230; C3&#xFF0C;&#x539F;&#x6587;&#x4EF6;&#x7528; B2&#xFF0C;&#x526F;&#x672C;&#x8FD8;&#x662F; B1&#x3002;</p>
<pre><code class="language-text">C3
 &#x251C;&#x2500;&#x2500; tree &#x2192; T3
 &#x2502;    &#x251C;&#x2500;&#x2500; hello.txt      &#x2192; B2
 &#x2502;    &#x2514;&#x2500;&#x2500; hello-copy.txt &#x2192; B1
 &#x2502;
 &#x2514;&#x2500;&#x2500; parent &#x2192; C2
</code></pre>
<h2 id="&#x4E03;&#x3001;&#x5220;&#x9664;&#x6587;&#x4EF6;&#xFF1A;&#x5BF9;&#x8C61;&#x4E0D;&#x4F1A;&#x7ACB;&#x5373;&#x6D88;&#x5931;"><a href="#&#x4E03;&#x3001;&#x5220;&#x9664;&#x6587;&#x4EF6;&#xFF1A;&#x5BF9;&#x8C61;&#x4E0D;&#x4F1A;&#x7ACB;&#x5373;&#x6D88;&#x5931;"></a>&#x4E03;&#x3001;&#x5220;&#x9664;&#x6587;&#x4EF6;&#xFF1A;&#x5BF9;&#x8C61;&#x4E0D;&#x4F1A;&#x7ACB;&#x5373;&#x6D88;&#x5931;</h2>
<pre><code class="language-bash">git rm hello-copy.txt
git commit -m <span class="hljs-string">&quot;delete hello-copy&quot;</span>
</code></pre>
<pre><code class="language-text">C4
 &#x251C;&#x2500;&#x2500; tree &#x2192; T4
 &#x2502;    &#x2514;&#x2500;&#x2500; hello.txt &#x2192; B2
 &#x2502;
 &#x2514;&#x2500;&#x2500; parent &#x2192; C3
</code></pre>
<p>&#x5220;&#x6389;&#x526F;&#x672C;&#x540E;&#xFF0C;&#x6CBF;&#x7236;&#x63D0;&#x4EA4;&#x4ECD;&#x80FD;&#x8BBF;&#x95EE;&#x4E4B;&#x524D;&#x7684;&#x5FEB;&#x7167;&#x3002;</p>
<pre><code class="language-text">C4 &#x2192; C3 &#x2192; C2 &#x2192; C1
 &#x2193;    &#x2193;    &#x2193;    &#x2193;
T4   T3   T2   T1
</code></pre>
<p>&#x4ECE; <code>main</code> &#x987A;&#x7740; C4 &#x627E;&#x5230; C3&#xFF0C;&#x518D;&#x8BFB; C3 &#x7684; Tree T3&#xFF0C;&#x8FD8;&#x80FD;&#x901A;&#x8FC7;&#x526F;&#x672C;&#x7684;&#x540D;&#x5B57;&#x627E;&#x5230; B1&#x3002;Git &#x628A;&#x8FD9;&#x6837;&#x6CBF;&#x5F15;&#x7528;&#x627E;&#x5F97;&#x5230;&#x7684;&#x5BF9;&#x8C61;&#x53EB;&#x4F5C;<strong>&#x53EF;&#x8FBE;&#x5BF9;&#x8C61;</strong>&#x3002;</p>
<h2 id="&#x516B;&#x3001;Tree Entry &#x4E2D;&#x7684;&#x6743;&#x9650;&#x4FE1;&#x606F;"><a href="#&#x516B;&#x3001;Tree Entry &#x4E2D;&#x7684;&#x6743;&#x9650;&#x4FE1;&#x606F;"></a>&#x516B;&#x3001;Tree Entry &#x4E2D;&#x7684;&#x6743;&#x9650;&#x4FE1;&#x606F;</h2>
<p>&#x56DE;&#x5934;&#x770B;&#x7B2C;&#x4E00;&#x6B21;&#x63D0;&#x4EA4;&#x91CC;&#x7684; <code>100644</code>&#x3002;&#x5B83;&#x548C;&#x6587;&#x4EF6;&#x540D;&#x4E00;&#x8D77;&#x8BB0;&#x5728; Tree Entry &#x91CC;&#xFF0C;&#x6240;&#x4EE5;&#x4E24;&#x6761;&#x8BB0;&#x5F55;&#x53EF;&#x4EE5;&#x6307;&#x5411;&#x540C;&#x4E00;&#x4E2A; Blob&#xFF0C;&#x5404;&#x81EA;&#x7528;&#x4E0D;&#x540C;&#x7684;&#x6587;&#x4EF6;&#x6A21;&#x5F0F;&#x3002;</p>
<pre><code class="language-text">100644 a.txt\\0&lt;B1&gt;
100755 b.txt\\0&lt;B1&gt;
</code></pre>
<p>&#x4E24;&#x4E2A;&#x6587;&#x4EF6;&#x5171;&#x7528; B1&#xFF0C;&#x5176;&#x4E2D;&#x53EA;&#x6709; <code>b.txt</code> &#x53EF;&#x6267;&#x884C;&#x3002;&#x4E0B;&#x9762;&#x662F; Git &#x5E38;&#x89C1;&#x7684;&#x6A21;&#x5F0F;&#x3002;</p>
<table>
<thead>
<tr>
<th>Mode</th>
<th>&#x542B;&#x4E49;</th>
</tr>
</thead>
<tbody>
<tr>
<td>100644</td>
<td>&#x666E;&#x901A;&#x975E;&#x6267;&#x884C;&#x6587;&#x4EF6;</td>
</tr>
<tr>
<td>100755</td>
<td>&#x666E;&#x901A;&#x53EF;&#x6267;&#x884C;&#x6587;&#x4EF6;</td>
</tr>
<tr>
<td>120000</td>
<td>&#x7B26;&#x53F7;&#x94FE;&#x63A5;</td>
</tr>
<tr>
<td>040000</td>
<td>&#x5B50;&#x76EE;&#x5F55; Tree</td>
</tr>
<tr>
<td>160000</td>
<td>Submodule / Gitlink</td>
</tr>
</tbody>
</table>
<p>&#x5BF9;&#x666E;&#x901A;&#x6587;&#x4EF6;&#xFF0C;Git &#x4E3B;&#x8981;&#x8BB0;&#x5F55;&#x53EF;&#x6267;&#x884C;&#x4F4D;&#x3002;&#x6BD4;&#x5982; Unix &#x6743;&#x9650; <code>600</code>&#x3001;<code>640</code> &#x90FD;&#x4F1A;&#x8BB0;&#x4F5C; <code>100644</code>&#xFF0C;<code>700</code>&#x3001;<code>750</code> &#x90FD;&#x4F1A;&#x8BB0;&#x4F5C; <code>100755</code>&#x3002;&#x6240;&#x4EE5; git &#x4FDD;&#x5B58;&#x7684;&#x5E76;&#x4E0D;&#x662F;&#x4E00;&#x4E2A;&#x8DE8;&#x7CFB;&#x7EDF;&#x7684;&#x5B8C;&#x7F8E;&#x7684;&#x6743;&#x9650;&#x4FE1;&#x606F;</p>
<h2 id="&#x4E5D;&#x3001;&#x5206;&#x652F;&#xFF1A;&#x53EA;&#x662F; Commit &#x7684;&#x5F15;&#x7528;"><a href="#&#x4E5D;&#x3001;&#x5206;&#x652F;&#xFF1A;&#x53EA;&#x662F; Commit &#x7684;&#x5F15;&#x7528;"></a>&#x4E5D;&#x3001;&#x5206;&#x652F;&#xFF1A;&#x53EA;&#x662F; Commit &#x7684;&#x5F15;&#x7528;</h2>
<pre><code class="language-bash">git branch old-version HEAD~2 <span class="hljs-comment"># &#x4ECE;&#x5F53;&#x524D; C4 &#x6CBF;&#x7236;&#x63D0;&#x4EA4;&#x56DE;&#x9000;&#x4E24;&#x6B65;&#xFF0C;&#x5728; C2 &#x5EFA;&#x5206;&#x652F;</span>
</code></pre>
<p>&#x6B64;&#x65F6;&#x4E24;&#x4E2A;&#x5206;&#x652F;&#x5206;&#x522B;&#x6307;&#x5411;&#xFF1A;</p>
<pre><code class="language-text">main        &#x2192; C4
old-version &#x2192; C2
</code></pre>
<p>&#x521B;&#x5EFA;&#x5206;&#x652F;&#x53EA;&#x591A;&#x4E86;&#x4E00;&#x6761;&#x6307;&#x5411; C2 &#x7684;&#x5F15;&#x7528;&#xFF0C;Blob&#x3001;Tree &#x548C; Commit &#x90FD;&#x590D;&#x7528;&#x539F;&#x6765;&#x7684;&#x5BF9;&#x8C61;&#x3002;</p>
<pre><code class="language-bash">git switch old-version <span class="hljs-comment"># &#x5207;&#x6362;&#x5230;&#x6307;&#x5411; C2 &#x7684;&#x5206;&#x652F;</span>
</code></pre>
<p>Git &#x4F1A;&#x8BFB;&#x53D6;&#x76EE;&#x6807; Commit&#xFF0C;&#x7136;&#x540E;&#x6CBF;&#x7740;&#xFF1A;</p>
<pre><code class="language-text">Commit &#x2192; Tree &#x2192; Blob
</code></pre>
<p>&#x4ECE;&#x672C;&#x5730;&#x5BF9;&#x8C61;&#x5E93;&#x627E;&#x5230;&#x76EE;&#x6807;&#x7248;&#x672C;&#x7684;&#x5185;&#x5BB9;&#xFF0C;&#x518D;&#x66F4;&#x65B0; Index &#x548C;&#x5DE5;&#x4F5C;&#x533A;&#x3002;&#x8FD9;&#x91CC;&#x4F1A;&#x68C0;&#x51FA; C2 &#x91CC;&#x7684;&#x4E24;&#x4E2A;&#x6587;&#x4EF6;&#x3002;</p>
<pre><code class="language-text">hello.txt
hello-copy.txt
</code></pre>
<h2 id="&#x5341;&#x3001;Push&#xFF1A;Git &#x7A76;&#x7ADF;&#x4F20;&#x8F93;&#x4E86;&#x4EC0;&#x4E48;&#xFF1F;"><a href="#&#x5341;&#x3001;Push&#xFF1A;Git &#x7A76;&#x7ADF;&#x4F20;&#x8F93;&#x4E86;&#x4EC0;&#x4E48;&#xFF1F;"></a>&#x5341;&#x3001;Push&#xFF1A;Git &#x7A76;&#x7ADF;&#x4F20;&#x8F93;&#x4E86;&#x4EC0;&#x4E48;&#xFF1F;</h2>
<pre><code class="language-bash">git switch main <span class="hljs-comment"># &#x5207;&#x56DE; C4</span>
git init --bare -b main ../remote.git <span class="hljs-comment"># &#x521B;&#x5EFA;&#x7A7A;&#x7684;&#x88F8;&#x4ED3;&#x5E93;&#xFF0C;&#x6A21;&#x62DF;&#x8FDC;&#x7AEF;</span>
git remote add origin ../remote.git <span class="hljs-comment"># &#x914D;&#x7F6E;&#x8FDC;&#x7AEF;&#x5730;&#x5740;</span>
git push -u origin main <span class="hljs-comment"># &#x63A8;&#x9001; main&#xFF0C;&#x5E76;&#x8BBE;&#x7F6E;&#x4E0A;&#x6E38;&#x5206;&#x652F;</span>
</code></pre>
<p>&#x8FDC;&#x7AEF;&#x7684; <code>main</code> &#x8981;&#x6307;&#x5411; C4&#xFF0C;&#x5F97;&#x5148;&#x62FF;&#x5230;&#x5B83;&#x9700;&#x8981;&#x7684;&#x5BF9;&#x8C61;&#x3002;Git &#x4F1A;&#x6839;&#x636E;&#x8FDC;&#x7AEF;&#x5DF2;&#x6709;&#x7684;&#x5F15;&#x7528;&#x5224;&#x65AD;&#x54EA;&#x4E9B;&#x5BF9;&#x8C61;&#x53EF;&#x4EE5;&#x7701;&#x4E0B;&#x3002;&#x8FD9;&#x6B21;&#x8FDC;&#x7AEF;&#x662F;&#x7A7A;&#x7684;&#xFF0C;&#x4ECE; C4 &#x80FD;&#x8D70;&#x5230;&#x7684;&#x5BF9;&#x8C61;&#x90FD;&#x5F97;&#x53D1;&#x8FC7;&#x53BB;&#x3002;</p>
<pre><code class="language-text">C4&#x3001;C3&#x3001;C2&#x3001;C1
T4&#x3001;T3&#x3001;T2&#x3001;T1
B1&#x3001;B2
</code></pre>
<p>&#x4E00;&#x5171; 10 &#x4E2A;&#x903B;&#x8F91;&#x5BF9;&#x8C61;&#xFF0C;Git &#x4F1A;&#x628A;&#x5B83;&#x4EEC;&#x88C5;&#x8FDB; Packfile &#x53D1;&#x9001;&#x3002;</p>
<p>Push &#x5B8C;&#x6210;&#x540E;&#xFF0C;&#x8FDC;&#x7AEF;&#x66F4;&#x65B0;&#x5206;&#x652F;&#x5F15;&#x7528;&#xFF1A;</p>
<pre><code class="language-text">refs/heads/main &#x2192; C4
</code></pre>
<h2 id="&#x5341;&#x4E00;&#x3001;Packfile&#xFF1A;Git &#x5982;&#x4F55;&#x9AD8;&#x6548;&#x5B58;&#x50A8;&#x5BF9;&#x8C61;&#xFF1F;"><a href="#&#x5341;&#x4E00;&#x3001;Packfile&#xFF1A;Git &#x5982;&#x4F55;&#x9AD8;&#x6548;&#x5B58;&#x50A8;&#x5BF9;&#x8C61;&#xFF1F;"></a>&#x5341;&#x4E00;&#x3001;Packfile&#xFF1A;Git &#x5982;&#x4F55;&#x9AD8;&#x6548;&#x5B58;&#x50A8;&#x5BF9;&#x8C61;&#xFF1F;</h2>
<p>&#x72EC;&#x7ACB;&#x5BF9;&#x8C61;&#x5404;&#x5360;&#x4E00;&#x4E2A;&#x6587;&#x4EF6;&#xFF0C;&#x4ED3;&#x5E93;&#x5927;&#x4E86;&#x5C31;&#x4F1A;&#x79EF;&#x7D2F;&#x8BB8;&#x591A;&#x5C0F;&#x6587;&#x4EF6;&#x3002;</p>
<pre><code class="language-bash">git gc <span class="hljs-comment"># &#x6574;&#x7406;&#x5BF9;&#x8C61;&#xFF0C;&#x5C06;&#x72EC;&#x7ACB;&#x5BF9;&#x8C61;&#x6253;&#x5305;</span>
</code></pre>
<p>&#x6253;&#x5305;&#x540E;&#xFF0C;&#x78C1;&#x76D8;&#x4E0A;&#x4F1A;&#x51FA;&#x73B0;&#x8FD9;&#x4E24;&#x79CD;&#x6587;&#x4EF6;&#x3002;</p>
<pre><code class="language-text">.git/objects/pack/
    pack-xxxx.pack
    pack-xxxx.idx
</code></pre>
<p><code>.pack</code> &#x4FDD;&#x5B58;&#x5BF9;&#x8C61;&#x6570;&#x636E;&#xFF0C;<code>.idx</code> &#x8BA9; Git &#x80FD;&#x4ECE; OID &#x67E5;&#x5230;&#x5BF9;&#x8C61;&#x8FD9;&#x6B21;&#x6253;&#x5305;&#x7684;&#x4F4D;&#x7F6E;&#xFF0C;&#x4E5F;&#x5C31;&#x662F;&#x5305;&#x5185;&#x504F;&#x79FB;&#xFF08;offset&#xFF09;&#x3002;</p>
<p>&#x6253;&#x5F00;&#x4E00;&#x4E2A; Packfile&#xFF0C;&#x4ECE;&#x5934;&#x5230;&#x5C3E;&#x662F;&#x8FD9;&#x4E9B;&#x5B57;&#x6BB5;&#x3002;</p>
<pre><code class="language-text">PACK
Version
Object Count
Object Entries
Checksum
</code></pre>
<p>Object Entry &#x53EF;&#x4EE5;&#x4FDD;&#x5B58;&#x5B8C;&#x6574;&#x5BF9;&#x8C61;&#xFF0C;&#x4E5F;&#x53EF;&#x4EE5;&#x4FDD;&#x5B58; Delta&#xFF0C;&#x7528; COPY &#x548C; INSERT &#x6307;&#x4EE4;&#x63CF;&#x8FF0;&#x5982;&#x4F55;&#x4ECE;&#x57FA;&#x5BF9;&#x8C61;&#x8FD8;&#x539F;&#x76EE;&#x6807;&#x5BF9;&#x8C61;&#x3002;</p>
<p>&#x5BF9;&#x8C61;&#x6362;&#x4E2A;&#x5305;&#x3001;&#x6362;&#x4E2A;&#x504F;&#x79FB;&#xFF0C;Commit &#x548C; Tree &#x91CC;&#x7684; OID &#x7167;&#x6837;&#x6709;&#x6548;&#x3002;&#x670D;&#x52A1;&#x7AEF;&#x548C;&#x5BA2;&#x6237;&#x7AEF;&#x56E0;&#x6B64;&#x53EF;&#x4EE5;&#x5404;&#x81EA;&#x6253;&#x5305;&#x3002;</p>
<h2 id="&#x5341;&#x4E8C;&#x3001;Clone&#xFF1A;&#x53E6;&#x4E00;&#x53F0;&#x673A;&#x5668;&#x5982;&#x4F55;&#x6062;&#x590D;&#x6574;&#x4E2A;&#x9879;&#x76EE;&#xFF1F;"><a href="#&#x5341;&#x4E8C;&#x3001;Clone&#xFF1A;&#x53E6;&#x4E00;&#x53F0;&#x673A;&#x5668;&#x5982;&#x4F55;&#x6062;&#x590D;&#x6574;&#x4E2A;&#x9879;&#x76EE;&#xFF1F;"></a>&#x5341;&#x4E8C;&#x3001;Clone&#xFF1A;&#x53E6;&#x4E00;&#x53F0;&#x673A;&#x5668;&#x5982;&#x4F55;&#x6062;&#x590D;&#x6574;&#x4E2A;&#x9879;&#x76EE;&#xFF1F;</h2>
<pre><code class="language-bash">git <span class="hljs-built_in">clone</span> --no-local ../remote.git ../machine-b <span class="hljs-comment"># &#x8D70;&#x4F20;&#x8F93;&#x6D41;&#x7A0B;&#xFF0C;&#x6A21;&#x62DF;&#x53E6;&#x4E00;&#x53F0;&#x673A;&#x5668;&#x514B;&#x9686;</span>
</code></pre>
<p>&#x514B;&#x9686;&#x65F6;&#xFF0C;Git &#x5148;&#x8BFB;&#x8FDC;&#x7AEF;&#x7684;&#x5F15;&#x7528;&#xFF0C;&#x786E;&#x5B9A;&#x8981;&#x4E0B;&#x8F7D;&#x54EA;&#x4E9B;&#x5BF9;&#x8C61;&#xFF0C;&#x901A;&#x5E38;&#x7528; Packfile &#x63A5;&#x6536;&#x3002;&#x5BF9;&#x8C61;&#x8FDB;&#x4E86;&#x672C;&#x5730;&#x5E93;&#xFF0C;Git &#x5C31;&#x5EFA;&#x597D; <code>main</code> &#x548C; <code>origin/main</code>&#xFF0C;&#x6309; C4 &#x586B;&#x597D;&#x6682;&#x5B58;&#x533A;&#xFF0C;&#x628A;&#x6587;&#x4EF6;&#x68C0;&#x51FA;&#x5230;&#x5DE5;&#x4F5C;&#x533A;&#x3002;</p>
<pre><code class="language-text">C4
 &#x2514;&#x2500;&#x2500; T4
      &#x2514;&#x2500;&#x2500; hello.txt &#x2192; B2
</code></pre>
<p>&#x5DE5;&#x4F5C;&#x533A;&#x53EA;&#x68C0;&#x51FA; <code>hello.txt</code>&#xFF0C;&#x5185;&#x5BB9;&#x662F; <code>hello git</code>&#x3002;</p>
<p>&#x8FD9;&#x91CC;&#x63A8;&#x9001;&#x7684;&#x662F; main&#x3002;&#x514B;&#x9686;&#x540E;&#x6CBF; main &#x7684;&#x63D0;&#x4EA4;&#x5386;&#x53F2;&#xFF0C;&#x4F9D;&#x7136;&#x53EF;&#x4EE5;&#x8BFB;&#x5230; C2 &#x7684; Tree &#x548C; Blob&#x3002;</p>
<pre><code class="language-bash">git -C ../machine-b show HEAD~2:hello-copy.txt <span class="hljs-comment"># &#x4ECE; C2 &#x8BFB;&#x53D6;&#x526F;&#x672C;&#xFF0C;&#x8F93;&#x51FA; hello world</span>
</code></pre>
<h2 id="&#x5341;&#x4E09;&#x3001;&#x5E95;&#x5C42;&#x80FD;&#x529B;&#x600E;&#x4E48;&#x53D8;&#x6210;&#x4E0A;&#x5C42;&#x8D44;&#x6E90;&#xFF1F;"><a href="#&#x5341;&#x4E09;&#x3001;&#x5E95;&#x5C42;&#x80FD;&#x529B;&#x600E;&#x4E48;&#x53D8;&#x6210;&#x4E0A;&#x5C42;&#x8D44;&#x6E90;&#xFF1F;"></a>&#x5341;&#x4E09;&#x3001;&#x5E95;&#x5C42;&#x80FD;&#x529B;&#x600E;&#x4E48;&#x53D8;&#x6210;&#x4E0A;&#x5C42;&#x8D44;&#x6E90;&#xFF1F;</h2>
<p>&#x6587;&#x4EF6;&#x7CFB;&#x7EDF;&#x63D0;&#x4F9B;&#x8BFB;&#x5199;&#x80FD;&#x529B;&#x3002;Git &#x5728;&#x4E0A;&#x9762;&#x5B9A;&#x4E49;&#x4E86;&#x5BF9;&#x8C61;&#x548C;&#x5F15;&#x7528;&#xFF0C;&#x624D;&#x6709;&#x4E86;&#x53EF;&#x4EE5;&#x68C0;&#x51FA;&#x3001;&#x4F20;&#x8F93;&#x548C;&#x6062;&#x590D;&#x7684;&#x7248;&#x672C;&#x3002;</p>
<p>Go &#x91CC;&#x5199;&#x4E00;&#x53E5; <code>go f()</code>&#xFF0C;&#x4EA4;&#x7ED9; runtime &#x7684;&#x662F;&#x4E00;&#x4E2A; goroutine&#xFF0C;runtime &#x518D;&#x627E;&#x7EBF;&#x7A0B;&#x6765;&#x8FD0;&#x884C;&#x5B83;&#x3002;Docker &#x5BB9;&#x5668;&#x4E5F;&#x662F;&#x8FD9;&#x4E48;&#x642D;&#x51FA;&#x6765;&#x7684;&#xFF0C;Linux namespaces &#x9694;&#x79BB;&#x5BB9;&#x5668;&#x80FD;&#x770B;&#x5230;&#x7684;&#x8D44;&#x6E90;&#xFF0C;cgroups &#x9650;&#x5236;&#x5B83;&#x80FD;&#x7528;&#x591A;&#x5C11;&#x3002;&#x865A;&#x62DF;&#x5185;&#x5B58;&#x7528;&#x9875;&#x8868;&#x628A;&#x8FDB;&#x7A0B;&#x770B;&#x5230;&#x7684;&#x5730;&#x5740;&#x6620;&#x5C04;&#x5230;&#x7269;&#x7406;&#x5185;&#x5B58;&#xFF0C;&#x6570;&#x636E;&#x5E93;&#x5219;&#x7528;&#x5B58;&#x50A8;&#x548C;&#x7D22;&#x5F15;&#x652F;&#x6491;&#x8868;&#x3001;&#x4E8B;&#x52A1;&#x548C;&#x67E5;&#x8BE2;&#x3002;</p>
<p>&#x56DE;&#x5230;&#x521A;&#x624D;&#x7684;&#x5B9E;&#x9A8C;&#xFF0C;<code>old-version</code> &#x53EA;&#x8BB0;&#x4E0B;&#x4E86;&#x4E00;&#x4E2A;&#x63D0;&#x4EA4; ID&#xFF0C;&#x5207;&#x8FC7;&#x53BB;&#x5C31;&#x80FD;&#x628A;&#x5F53;&#x65F6;&#x7684;&#x4E24;&#x4E2A;&#x6587;&#x4EF6;&#x90FD;&#x627E;&#x56DE;&#x6765;&#x3002;Git &#x501F;&#x52A9;&#x6587;&#x4EF6;&#x7CFB;&#x7EDF;&#x7684;&#x8BFB;&#x5199;&#x80FD;&#x529B;&#xFF0C;&#x8BA9;&#x4E00;&#x6574;&#x4EFD;&#x9879;&#x76EE;&#x5FEB;&#x7167;&#x53EF;&#x4EE5;&#x7528;&#x4E00;&#x4E2A;&#x63D0;&#x4EA4; ID &#x627E;&#x56DE;&#x3002;&#x8FD9;&#x5C31;&#x662F;**&#x8D44;&#x6E90;&#x518D;&#x62BD;&#x8C61;&#xFF08;Resource Abstraction&#xFF09;**&#x5728;&#x8FD9;&#x4E2A;&#x4F8B;&#x5B50;&#x91CC;&#x7684;&#x4F5C;&#x7528;&#x3002;</p>
<p>&#x90A3;&#x4E48;&#x95EE;&#x9898;&#x6765;&#x4E86;&#xFF1A;Agent &#x53C8;&#x662F;&#x5BF9;&#x4EC0;&#x4E48;&#x8D44;&#x6E90;&#x7684;&#x62BD;&#x8C61;&#xFF1F;</p>
`,E=[{level:1,title:"资源再抽象：Git 如何把文件变成可追溯的版本",children:[{level:2,title:"一、Git 的核心对象模型",children:[]},{level:2,title:"二、从 git init 开始",children:[]},{level:2,title:"三、第一次 git add：创建 Blob",children:[]},{level:2,title:"四、第一次 git commit：创建 Tree 和 Commit",children:[]},{level:2,title:"五、复制文件：相同内容只需要一个 Blob",children:[]},{level:2,title:"六、修改文件：创建新的 Blob，但保留旧版本",children:[]},{level:2,title:"七、删除文件：对象不会立即消失",children:[]},{level:2,title:"八、Tree Entry 中的权限信息",children:[]},{level:2,title:"九、分支：只是 Commit 的引用",children:[]},{level:2,title:"十、Push：Git 究竟传输了什么？",children:[]},{level:2,title:"十一、Packfile：Git 如何高效存储对象？",children:[]},{level:2,title:"十二、Clone：另一台机器如何恢复整个项目？",children:[]},{level:2,title:"十三、底层能力怎么变成上层资源？",children:[]}]}];export{x as attributes,F as html,E as nestedHeaders};
