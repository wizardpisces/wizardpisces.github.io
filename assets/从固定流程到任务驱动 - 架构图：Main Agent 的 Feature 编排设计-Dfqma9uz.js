const x={},n=`<h1 id="1. &#x603B;&#x89C8;&#xFF1A;&#x4ECE;&#x81EA;&#x7136;&#x8BED;&#x8A00;&#x9700;&#x6C42;&#x5230;&#x6700;&#x7EC8;&#x4EA4;&#x4ED8;"><a href="#1. &#x603B;&#x89C8;&#xFF1A;&#x4ECE;&#x81EA;&#x7136;&#x8BED;&#x8A00;&#x9700;&#x6C42;&#x5230;&#x6700;&#x7EC8;&#x4EA4;&#x4ED8;"></a><strong>1. &#x603B;&#x89C8;&#xFF1A;&#x4ECE;&#x81EA;&#x7136;&#x8BED;&#x8A00;&#x9700;&#x6C42;&#x5230;&#x6700;&#x7EC8;&#x4EA4;&#x4ED8;</strong></h1>
<pre><code>                +---------------------------+
                |   Natural Language&#x9700;&#x6C42;     |
                +-------------+-------------+
                              |
                              v
                +---------------------------+
                |    Requirement Analyzer   |
                |  &#x9700;&#x6C42;&#x5206;&#x6790;&#x3001;&#x4E1A;&#x52A1;&#x89C4;&#x5219;&#x63D0;&#x53D6;     |
                +-------------+-------------+
                              |
                              v
                +---------------------------+
                |      Feature Planner      |
                |      Feature Decomposition|
                +-------------+-------------+
                              |
                              v
                +---------------------------+
                |       Plan Reviewer       |
                |       &#x62C6;&#x5206;&#x8D28;&#x91CF;&#x68C0;&#x67E5;          |
                +-------------+-------------+
                              |
                              v
                +---------------------------+
                |       Feature DAG         |
                |   &#x5168;&#x5C40;&#x552F;&#x4E00;&#x7684;&#x4F9D;&#x8D56;&#x5173;&#x7CFB;&#x7ED3;&#x6784;    |
                +-------------+-------------+
                              |
                              v
                +---------------------------+
                |     Execution Planner     |
                |   Agent&#x5206;&#x914D;&#x3001;&#x5E76;&#x884C;&#x5EA6;&#x5206;&#x6790;     |
                +-------------+-------------+
                              |
                              v
                +---------------------------+
                |    Parallel Development   |
                |                           |
                |  Agent A   Agent B   Agent C|
                |     |         |        |    |
                |  Worktree  Worktree Worktree|
                |     |         |        |    |
                |  Branch A  Branch B Branch C|
                +-------------+-------------+
                              |
                              v
                +---------------------------+
                |    Integration Manager    |
                |  Merge / Conflict Resolve |
                +-------------+-------------+
                              |
                              v
                +---------------------------+
                |     Integration Tests     |
                |    Build / Regression     |
                +-------------+-------------+
                              |
                              v
                +---------------------------+
                |         Verifier          |
                |    Requirement Verification|
                +-------------+-------------+
                              |
                              v
                +---------------------------+
                |      Final Deliverable    |
                +---------------------------+
</code></pre>
<h1 id="2. &#x9700;&#x6C42;&#x5206;&#x6790;&#x4E0E;&#x62C6;&#x5206;&#xFF1A;&#x4ECE;&#x4E1A;&#x52A1;&#x89C4;&#x5219;&#x5230; Feature"><a href="#2. &#x9700;&#x6C42;&#x5206;&#x6790;&#x4E0E;&#x62C6;&#x5206;&#xFF1A;&#x4ECE;&#x4E1A;&#x52A1;&#x89C4;&#x5219;&#x5230; Feature"></a><strong>2. &#x9700;&#x6C42;&#x5206;&#x6790;&#x4E0E;&#x62C6;&#x5206;&#xFF1A;&#x4ECE;&#x4E1A;&#x52A1;&#x89C4;&#x5219;&#x5230; Feature</strong></h1>
<p>&#x6838;&#x5FC3;&#x601D;&#x60F3;&#xFF1A;&#x5148;&#x6309;&#x7528;&#x6237;&#x884C;&#x4E3A;&#x548C;&#x4E1A;&#x52A1;&#x4EF7;&#x503C;&#x62C6; Feature&#xFF0C;&#x800C;&#x4E0D;&#x662F;&#x6309;&#x6280;&#x672F;&#x5C42;&#x62C6;&#x5206;&#x3002;</p>
<p><strong>&#x4E0D;&#x63A8;&#x8350;&#xFF1A;Horizontal Slicing</strong></p>
<pre><code>             User Management
                    |
          +---------+---------+
          |         |         |
          v         v         v
       Database   Backend  Frontend
          |         |         |
          +---------+---------+
                    |
                    v
             Integration
</code></pre>
<p>&#x95EE;&#x9898;&#xFF1A;&#x4E09;&#x4E2A;&#x90E8;&#x5206;&#x5404;&#x81EA;&#x5B8C;&#x6210;&#xFF0C;&#x4F46;&#x7528;&#x6237;&#x4ECD;&#x7136;&#x65E0;&#x6CD5;&#x4F7F;&#x7528;&#x5B8C;&#x6574;&#x529F;&#x80FD;&#x3002;</p>
<p><strong>&#x63A8;&#x8350;&#xFF1A;Vertical Slicing</strong></p>
<pre><code>             User Management
                    |
       +------------+------------+
       |            |            |
       v            v            v
   Feature A    Feature B    Feature C
   &#x7528;&#x6237;&#x6CE8;&#x518C;      &#x7528;&#x6237;&#x767B;&#x5F55;      &#x4FEE;&#x6539;&#x8D44;&#x6599;
       |            |            |
   +---+---+    +---+---+    +---+---+
   |   |   |    |   |   |    |   |   |
   UI API DB    UI API DB    UI API DB
   |   |   |    |   |   |    |   |   |
   +---+---+    +---+---+    +---+---+
       |            |            |
       v            v            v
    Feature A    Feature B    Feature C
    &#x72EC;&#x7ACB;&#x9A8C;&#x6536;      &#x72EC;&#x7ACB;&#x9A8C;&#x6536;      &#x72EC;&#x7ACB;&#x9A8C;&#x6536;
</code></pre>
<p>&#x6BCF;&#x4E2A; Feature &#x5C3D;&#x53EF;&#x80FD;&#x5F62;&#x6210;&#x72EC;&#x7ACB;&#x7684;&#x4E1A;&#x52A1;&#x95ED;&#x73AF;&#x3002;</p>
<h1 id="3. &#x62C6;&#x5206;&#x8D28;&#x91CF;&#x68C0;&#x67E5;&#xFF1A;&#x8BC4;&#x5BA1; Feature &#x8349;&#x6848;&#x5E76;&#x51BB;&#x7ED3;&#x8BA1;&#x5212;"><a href="#3. &#x62C6;&#x5206;&#x8D28;&#x91CF;&#x68C0;&#x67E5;&#xFF1A;&#x8BC4;&#x5BA1; Feature &#x8349;&#x6848;&#x5E76;&#x51BB;&#x7ED3;&#x8BA1;&#x5212;"></a><strong>3. &#x62C6;&#x5206;&#x8D28;&#x91CF;&#x68C0;&#x67E5;&#xFF1A;&#x8BC4;&#x5BA1; Feature &#x8349;&#x6848;&#x5E76;&#x51BB;&#x7ED3;&#x8BA1;&#x5212;</strong></h1>
<p>&#x62C6;&#x5206;&#x7ED3;&#x679C;&#x4E0D;&#x8981;&#x6C42;&#x6BCF;&#x6B21;&#x5B8C;&#x5168;&#x4E00;&#x81F4;&#xFF0C;&#x4F46;&#x5FC5;&#x987B;&#x6EE1;&#x8DB3;&#x8D28;&#x91CF;&#x8981;&#x6C42;&#x3002;</p>
<pre><code>          Initial Decomposition
                    |
                    v
              Feature DAG
                    |
                    v
             Plan Reviewer
                    |
       +------------+------------+
       |                         |
       v                         v
    PASS                       FAIL
       |                         |
       v                         v
     Freeze                 Local Revision
       |                         |
       v                         |
   Development &lt;-----------------+
</code></pre>
<p>&#x68C0;&#x67E5;&#x516D;&#x9879;&#xFF1A;</p>
<pre><code>+----------------------+-----------------------------+
| Coverage             | &#x9700;&#x6C42;&#x662F;&#x5426;&#x5168;&#x90E8;&#x8986;&#x76D6;             |
| Clarity              | Feature &#x8FB9;&#x754C;&#x662F;&#x5426;&#x660E;&#x786E;         |
| Independence         | &#x662F;&#x5426;&#x5C3D;&#x91CF;&#x51CF;&#x5C11;&#x4F9D;&#x8D56;             |
| Testability          | &#x662F;&#x5426;&#x6709;&#x660E;&#x786E;&#x9A8C;&#x6536;&#x6807;&#x51C6;           |
| Boundedness          | Feature &#x662F;&#x5426;&#x8FC7;&#x5927;             |
| Consistency          | &#x662F;&#x5426;&#x91CD;&#x590D;&#x6216;&#x4E92;&#x76F8;&#x77DB;&#x76FE;           |
+----------------------+-----------------------------+
</code></pre>
<h1 id="4. &#x5168;&#x5C40;&#x8C03;&#x5EA6;&#xFF1A;&#x7528; Feature DAG &#x7BA1;&#x7406;&#x4F9D;&#x8D56;&#x4E0E;&#x72B6;&#x6001;"><a href="#4. &#x5168;&#x5C40;&#x8C03;&#x5EA6;&#xFF1A;&#x7528; Feature DAG &#x7BA1;&#x7406;&#x4F9D;&#x8D56;&#x4E0E;&#x72B6;&#x6001;"></a><strong>4. &#x5168;&#x5C40;&#x8C03;&#x5EA6;&#xFF1A;&#x7528; Feature DAG &#x7BA1;&#x7406;&#x4F9D;&#x8D56;&#x4E0E;&#x72B6;&#x6001;</strong></h1>
<p>&#x4E0D;&#x9700;&#x8981;&#x518D;&#x5EFA;&#x7ACB;&#x4E00;&#x5F20;&#x5168;&#x5C40; Task DAG&#x3002;</p>
<pre><code>              Feature A
             &#x7528;&#x6237;&#x6CE8;&#x518C;
                  |
          +-------+-------+
          |               |
          v               v
      Feature B       Feature C
      &#x7528;&#x6237;&#x767B;&#x5F55;         &#x7528;&#x6237;&#x8D44;&#x6599;&#x7BA1;&#x7406;
          |               |
          +-------+-------+
                  |
                  v
              Feature D
              &#x7528;&#x6237;&#x6743;&#x9650;&#x7BA1;&#x7406;
</code></pre>
<p>&#x542B;&#x4E49;&#xFF1A;</p>
<ul>
<li>A&#x3001;B&#x3001;C&#x3001;D &#x53EF;&#x4EE5;&#x5E76;&#x884C;</li>
<li>DAG &#x662F;&#x5168;&#x5C40;&#x8C03;&#x5EA6;&#x548C;&#x72B6;&#x6001;&#x7BA1;&#x7406;&#x7684;&#x552F;&#x4E00;&#x4F9D;&#x636E;&#x3002;</li>
</ul>
<h1 id="5. &#x6267;&#x884C;&#x89C4;&#x5212;&#xFF1A;&#x4ECE; Feature &#x5230; Agent &#x5206;&#x5DE5;"><a href="#5. &#x6267;&#x884C;&#x89C4;&#x5212;&#xFF1A;&#x4ECE; Feature &#x5230; Agent &#x5206;&#x5DE5;"></a><strong>5. &#x6267;&#x884C;&#x89C4;&#x5212;&#xFF1A;&#x4ECE; Feature &#x5230; Agent &#x5206;&#x5DE5;</strong></h1>
<p>&#x591A;&#x4E2A; Agent&#x534F;&#x540C;&#xFF1A;</p>
<pre><code>          Feature A: &#x7528;&#x6237;&#x6CE8;&#x518C;
                    |
              Execution Plan
                    |
        +-----------+-----------+
        |           |           |
        v           v           v
    Agent A     Agent B     Agent C
    Backend     Frontend     Tests
        |           |           |
        v           v           v
    Branch A   Branch B    Branch C
        |           |           |
        +-----------+-----------+
                    |
                    v
               Integration
                    |
                    v
                 Feature A
                  Complete
</code></pre>
<p>&#x6CE8;&#x610F;&#xFF1A;&#x8FD9;&#x662F; Feature &#x5185;&#x90E8;&#x7684;&#x5C40;&#x90E8;&#x534F;&#x4F5C;&#xFF0C;&#x4E0D;&#x9700;&#x8981;&#x63D0;&#x5347;&#x4E3A;&#x5168;&#x5C40; DAG&#x3002;</p>
<h1 id="6. &#x53D8;&#x66F4;&#x68C0;&#x67E5;&#xFF1A;&#x4ECE;&#x9884;&#x8BA1;&#x4FEE;&#x6539;&#x5230;&#x5B9E;&#x9645; Git Diff"><a href="#6. &#x53D8;&#x66F4;&#x68C0;&#x67E5;&#xFF1A;&#x4ECE;&#x9884;&#x8BA1;&#x4FEE;&#x6539;&#x5230;&#x5B9E;&#x9645; Git Diff"></a><strong>6. &#x53D8;&#x66F4;&#x68C0;&#x67E5;&#xFF1A;&#x4ECE;&#x9884;&#x8BA1;&#x4FEE;&#x6539;&#x5230;&#x5B9E;&#x9645; Git Diff</strong></h1>
<p>&#x7B2C;&#x4E00;&#x7248;&#x4E0D;&#x9700;&#x8981;&#x5B8C;&#x6574; Code Ownership Map&#x3002;</p>
<p>&#x53EA;&#x9700;&#x8981;&#x6BD4;&#x8F83; Agent &#x7684; Expected Changes&#x3002;</p>
<pre><code>               Agent A
                   |
                   v
           Expected Changes A
                   |
                   |
               Agent B
                   |
                   v
           Expected Changes B
                   |
                   |
                   v
           Path Overlap Detection
                   |
          +--------+--------+
          |        |        |
          v        v        v
       No Overlap  Same Dir  Same File
          |        |        |
          v        v        v
        Parallel  Warning   Serialize
</code></pre>
<p>&#x6838;&#x5FC3;&#x5224;&#x65AD;&#xFF1A;</p>
<pre><code>Conflict(A, B) = Files(A) &#x2229; Files(B)
</code></pre>
<p>&#x5B9E;&#x9645;&#x5F00;&#x53D1;&#x5B8C;&#x6210;&#x540E;&#xFF0C;&#x518D;&#x901A;&#x8FC7; Git Diff &#x83B7;&#x53D6;&#x771F;&#x5B9E;&#x4FEE;&#x6539;&#x6587;&#x4EF6;&#xFF1A;</p>
<pre><code>Expected Changes
       |
       v
Agent Development
       |
       v
Actual Git Diff
       |
       v
Compare Expected vs Actual
       |
       v
Path Overlap Detection
</code></pre>
<p>&#x6CE8;&#x610F;&#xFF1A;&#x6587;&#x4EF6;&#x6CA1;&#x6709;&#x91CD;&#x53E0;&#x4E0D;&#x4EE3;&#x8868;&#x6CA1;&#x6709;&#x8BED;&#x4E49;&#x51B2;&#x7A81;&#xFF0C;&#x56E0;&#x6B64;&#x4ECD;&#x7136;&#x9700;&#x8981;&#x96C6;&#x6210;&#x6D4B;&#x8BD5;&#x3002;</p>
<h1 id="7. &#x5F00;&#x53D1;&#x4E0E;&#x96C6;&#x6210;&#xFF1A;&#x4ECE;&#x9694;&#x79BB;&#x5206;&#x652F;&#x5230;&#x5408;&#x5E76;&#x3001;&#x6D4B;&#x8BD5;&#x4E0E;&#x9A8C;&#x6536;"><a href="#7. &#x5F00;&#x53D1;&#x4E0E;&#x96C6;&#x6210;&#xFF1A;&#x4ECE;&#x9694;&#x79BB;&#x5206;&#x652F;&#x5230;&#x5408;&#x5E76;&#x3001;&#x6D4B;&#x8BD5;&#x4E0E;&#x9A8C;&#x6536;"></a><strong>7. &#x5F00;&#x53D1;&#x4E0E;&#x96C6;&#x6210;&#xFF1A;&#x4ECE;&#x9694;&#x79BB;&#x5206;&#x652F;&#x5230;&#x5408;&#x5E76;&#x3001;&#x6D4B;&#x8BD5;&#x4E0E;&#x9A8C;&#x6536;</strong></h1>
<p>&#x8FD9;&#x662F;&#x6211;&#x4EEC;&#x8BA8;&#x8BBA;&#x540E;&#x503E;&#x5411;&#x91C7;&#x7528;&#x7684;&#x9ED8;&#x8BA4;&#x6A21;&#x5F0F;&#x3002;</p>
<pre><code>                 Feature / Task
                        |
           +------------+------------+
           |            |            |
           v            v            v
        Agent A      Agent B      Agent C
           |            |            |
           v            v            v
       Worktree A   Worktree B   Worktree C
           |            |            |
           v            v            v
        Branch A     Branch B     Branch C
           |            |            |
           v            v            v
       Unit Test    Unit Test    Unit Test
           |            |            |
           v            v            v
      Contract Test Contract Test Contract Test
           |            |            |
           +------------+------------+
                        |
                        v
                Integration Manager
                        |
                        v
                 Unified Merge
                        |
                        v
                Integration Testing
                        |
                        v
                   Verification
</code></pre>
<p>&#x5173;&#x952E;&#x533A;&#x522B;&#xFF1A;</p>
<ul>
<li>Agent &#x5F00;&#x53D1;&#x671F;&#x95F4;&#x4E0D;&#x9700;&#x8981;&#x9891;&#x7E41;&#x5408;&#x5E76;&#x3002;</li>
<li>&#x6BCF;&#x4E2A; Agent &#x72EC;&#x7ACB;&#x6D4B;&#x8BD5;&#x3002;</li>
<li>&#x4F7F;&#x7528; Contract Test &#x63D0;&#x524D;&#x9A8C;&#x8BC1;&#x517C;&#x5BB9;&#x6027;&#x3002;</li>
<li>&#x6700;&#x540E;&#x96C6;&#x4E2D;&#x5408;&#x5E76;&#x3002;</li>
<li>&#x901A;&#x8FC7; Integration Test &#x53D1;&#x73B0;&#x7EC4;&#x5408;&#x95EE;&#x9898;&#x3002;</li>
</ul>
<h1 id="8. &#x53CD;&#x9988;&#x652F;&#x7EBF;&#xFF1A;&#x53D1;&#x73B0;&#x62C6;&#x5206;&#x95EE;&#x9898;&#x540E;&#x4FEE;&#x6B63; Feature &#x5E76;&#x751F;&#x6210;&#x65B0;&#x7248;&#x672C;"><a href="#8. &#x53CD;&#x9988;&#x652F;&#x7EBF;&#xFF1A;&#x53D1;&#x73B0;&#x62C6;&#x5206;&#x95EE;&#x9898;&#x540E;&#x4FEE;&#x6B63; Feature &#x5E76;&#x751F;&#x6210;&#x65B0;&#x7248;&#x672C;"></a><strong>8. &#x53CD;&#x9988;&#x652F;&#x7EBF;&#xFF1A;&#x53D1;&#x73B0;&#x62C6;&#x5206;&#x95EE;&#x9898;&#x540E;&#x4FEE;&#x6B63; Feature &#x5E76;&#x751F;&#x6210;&#x65B0;&#x7248;&#x672C;</strong></h1>
<p>&#x4E0D;&#x91CD;&#x65B0;&#x751F;&#x6210;&#x6574;&#x4E2A; DAG&#xFF0C;&#x53EA;&#x4FEE;&#x6539;&#x53D7;&#x5230;&#x5F71;&#x54CD;&#x7684; Feature&#xFF0C;&#x5E76;&#x6839;&#x636E;&#x5176;&#x6267;&#x884C;&#x72B6;&#x6001;&#x51B3;&#x5B9A;&#x4FEE;&#x6B63;&#x65B9;&#x5F0F;&#x3002;</p>
<ul>
<li>&#x53D8;&#x66F4;&#x662F;&#x5426;&#x5F71;&#x54CD;&#x539F; Feature &#x7684;&#x76EE;&#x6807;&#x548C;&#x9A8C;&#x6536;&#x6807;&#x51C6;&#xFF1F;</li>
<li>&#x539F; Feature &#x662F;&#x5426;&#x5DF2;&#x7ECF;&#x5F00;&#x59CB;&#x6267;&#x884C;&#xFF1F;</li>
<li>&#x65B0;&#x9700;&#x6C42;&#x662F;&#x5426;&#x4F9D;&#x8D56;&#x539F; Feature &#x7684;&#x4EA7;&#x51FA;&#xFF1F;</li>
<li>&#x5982;&#x679C;&#x4E0D;&#x5904;&#x7406;&#x53D8;&#x66F4;&#xFF0C;&#x539F; Feature &#x662F;&#x5426;&#x4ECD;&#x7136;&#x6709;&#x72EC;&#x7ACB;&#x4EA4;&#x4ED8;&#x4EF7;&#x503C;&#xFF1F;</li>
</ul>
<h2 id="8.1 &#x5F71;&#x54CD;&#x5206;&#x6790;&#xFF1A;&#x6309;&#x6267;&#x884C;&#x72B6;&#x6001;&#x9009;&#x62E9;&#x4FEE;&#x6B63;&#x65B9;&#x5F0F;"><a href="#8.1 &#x5F71;&#x54CD;&#x5206;&#x6790;&#xFF1A;&#x6309;&#x6267;&#x884C;&#x72B6;&#x6001;&#x9009;&#x62E9;&#x4FEE;&#x6B63;&#x65B9;&#x5F0F;"></a><strong>8.1 &#x5F71;&#x54CD;&#x5206;&#x6790;&#xFF1A;&#x6309;&#x6267;&#x884C;&#x72B6;&#x6001;&#x9009;&#x62E9;&#x4FEE;&#x6B63;&#x65B9;&#x5F0F;</strong></h2>
<pre><code>             Feature DAG V1
                   |
                   v
              Development
                   |
                   v
             Discover Issue
                   |
                   v
              Impact Analysis
                   |
                   v
            Check Feature Status
                   |
            +------+------+
            |             |
            v             v
        Not Started   In Progress /
                       Completed
            |             |
            v             v
      Modify Existing   Create New
         Feature       Correction Feature
            |             |
            +------+------+
                   |
                   v
            Update Feature DAG
                   |
                   v
          Revalidate Affected Nodes
                   |
                   v
             Plan Versioning
                   |
                   v
                Continue
</code></pre>
<h2 id="8.2 &#x8BA1;&#x5212;&#x7248;&#x672C;&#xFF1A;&#x4FDD;&#x7559;&#x65E7;&#x7248;&#x5E76;&#x8BB0;&#x5F55;&#x5C40;&#x90E8;&#x53D8;&#x66F4;"><a href="#8.2 &#x8BA1;&#x5212;&#x7248;&#x672C;&#xFF1A;&#x4FDD;&#x7559;&#x65E7;&#x7248;&#x5E76;&#x8BB0;&#x5F55;&#x5C40;&#x90E8;&#x53D8;&#x66F4;"></a><strong>8.2 &#x8BA1;&#x5212;&#x7248;&#x672C;&#xFF1A;&#x4FDD;&#x7559;&#x65E7;&#x7248;&#x5E76;&#x8BB0;&#x5F55;&#x5C40;&#x90E8;&#x53D8;&#x66F4;</strong></h2>
<p>&#x4FDD;&#x7559;&#x5386;&#x53F2;&#x7248;&#x672C;&#xFF0C;&#x4E0D;&#x8986;&#x76D6;&#x5DF2;&#x5F00;&#x59CB;&#x6267;&#x884C;&#x7684; Feature&#x3002;</p>
<pre><code>Plan V1
   |
   +--&gt; Feature A
   +--&gt; Feature B
   +--&gt; Feature C

       Discover Issue
              |
              v

Plan V2
   |
   +--&gt; Feature A (Unchanged)
   +--&gt; Feature B (Updated, if Not Started)
   +--&gt; Feature C (Unchanged)
   +--&gt; Feature D (New Correction, if In Progress / Completed)
</code></pre>
<h2 id="8.3 &#x66F4;&#x65B0;&#x7EA6;&#x675F;&#xFF1A;&#x4FDD;&#x7559;&#x6267;&#x884C;&#x57FA;&#x7EBF;&#x5E76;&#x91CD;&#x65B0;&#x9A8C;&#x8BC1;&#x53D7;&#x5F71;&#x54CD;&#x8282;&#x70B9;"><a href="#8.3 &#x66F4;&#x65B0;&#x7EA6;&#x675F;&#xFF1A;&#x4FDD;&#x7559;&#x6267;&#x884C;&#x57FA;&#x7EBF;&#x5E76;&#x91CD;&#x65B0;&#x9A8C;&#x8BC1;&#x53D7;&#x5F71;&#x54CD;&#x8282;&#x70B9;"></a><strong>8.3 &#x66F4;&#x65B0;&#x7EA6;&#x675F;&#xFF1A;&#x4FDD;&#x7559;&#x6267;&#x884C;&#x57FA;&#x7EBF;&#x5E76;&#x91CD;&#x65B0;&#x9A8C;&#x8BC1;&#x53D7;&#x5F71;&#x54CD;&#x8282;&#x70B9;</strong></h2>
<ul>
<li><strong>Not Started</strong>&#xFF1A;&#x76F4;&#x63A5;&#x4FEE;&#x6539;&#x539F; Feature&#x3002;</li>
<li><strong>In Progress / Completed</strong>&#xFF1A;&#x65B0;&#x589E; Revision / Hotfix / Follow-up Feature&#xFF0C;&#x4E0D;&#x8986;&#x76D6;&#x539F; Feature&#x3002;</li>
<li>&#x53EA;&#x8C03;&#x6574;&#x53D7;&#x5F71;&#x54CD;&#x7684; DAG &#x8282;&#x70B9;&#x548C;&#x4F9D;&#x8D56;&#x5173;&#x7CFB;&#x3002;</li>
<li>&#x65B0;&#x589E;&#x4FEE;&#x6B63; Feature &#x8BB0;&#x5F55; <code>origin_feature_id</code>&#xFF0C;&#x4F46;&#x53EA;&#x6709;&#x5B58;&#x5728;&#x5B9E;&#x9645;&#x6267;&#x884C;&#x4F9D;&#x8D56;&#x65F6;&#x624D;&#x5EFA;&#x7ACB; DAG &#x4F9D;&#x8D56;&#x8FB9;&#x3002;</li>
<li>&#x6BCF;&#x6B21;&#x4FEE;&#x6539;&#x751F;&#x6210;&#x65B0;&#x7684; Plan Version&#xFF0C;&#x5E76;&#x91CD;&#x65B0;&#x9A8C;&#x8BC1;&#x53D7;&#x5F71;&#x54CD;&#x7684;&#x8282;&#x70B9;&#x3002;</li>
</ul>
<p><strong>&#x6838;&#x5FC3;&#x539F;&#x5219;&#xFF1A;Feature &#x4E00;&#x65E6;&#x8FDB;&#x5165; In Progress&#xFF0C;&#x5C31;&#x5EFA;&#x7ACB;&#x4E86;&#x6267;&#x884C;&#x57FA;&#x7EBF;&#x3002;&#x540E;&#x7EED;&#x4FEE;&#x6B63;&#x901A;&#x8FC7;&#x65B0;&#x589E; Feature &#x5B9E;&#x73B0;&#xFF0C;&#x800C;&#x4E0D;&#x662F;&#x8986;&#x76D6;&#x5DF2;&#x6709;&#x6267;&#x884C;&#x8BB0;&#x5F55;&#x3002;</strong>&#xFF08;&#x5982;&#x679C;&#x539F;&#x672C;&#x662F;&#x5E94;&#x8BE5;&#x878D;&#x5408;&#x5230;&#x67D0;&#x4E2A; feature &#x7684;&#xFF0C;&#x88AB;&#x8FEB;&#x62C6;&#x5206;&#x51FA;&#x65B0; feature &#x7684;&#xFF0C;&#x90A3;&#x4E00;&#x5B9A;&#x9700;&#x8981;&#x57FA;&#x4E8E;&#x4E0A;&#x4E00;&#x4E2A; feature &#x7684;&#x6267;&#x884C;&#x5206;&#x652F;&#x8FDB;&#x884C;&#x540E;&#x7EED;&#x7684;&#x4EFB;&#x52A1;&#xFF0C;&#x6700;&#x7EC8;&#x90FD;&#x6267;&#x884C;&#x5B8C;&#x6210;&#x540E;&#x81EA;&#x52A8;&#x5408;&#x5E76;&#x6210;&#x4E00;&#x4E2A; feature&#xFF09;</p>
<h1 id="9. &#x8BBE;&#x8BA1;&#x51B3;&#x7B56;&#x6C47;&#x603B;"><a href="#9. &#x8BBE;&#x8BA1;&#x51B3;&#x7B56;&#x6C47;&#x603B;"></a><strong>9. &#x8BBE;&#x8BA1;&#x51B3;&#x7B56;&#x6C47;&#x603B;</strong></h1>
<table>
<thead>
<tr>
<th style="text-align:left">&#x8BBE;&#x8BA1;&#x95EE;&#x9898;</th>
<th style="text-align:left">&#x6700;&#x7EC8;&#x51B3;&#x7B56;</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:left">Feature &#x600E;&#x4E48;&#x62C6;&#xFF1F;</td>
<td style="text-align:left">Vertical Slice / Business Capability &#x4F18;&#x5148;</td>
</tr>
<tr>
<td style="text-align:left">&#x62C6;&#x5206;&#x662F;&#x5426;&#x8981;&#x6C42;&#x786E;&#x5B9A;&#x6027;&#xFF1F;</td>
<td style="text-align:left">&#x4E0D;&#x8981;&#x6C42;&#x552F;&#x4E00;&#x7ED3;&#x679C;&#xFF0C;&#x4F46;&#x8981;&#x6C42;&#x5B8C;&#x5907;&#x6027;&#xFF08;&#x62FC;&#x8D77;&#x6765;&#x662F;&#x5B8C;&#x6574;&#x7684;&#xFF0C;&#x8986;&#x76D6;&#x7387; 100%&#xFF09;</td>
</tr>
<tr>
<td style="text-align:left">&#x62C6;&#x5206;&#x51FA;&#x9519;&#x600E;&#x4E48;&#x529E;&#xFF1F;</td>
<td style="text-align:left">&#x5C40;&#x90E8;&#x4FEE;&#x6B63;&#x3001;&#x7248;&#x672C;&#x5316;&#x3001;&#x5F71;&#x54CD;&#x5206;&#x6790;</td>
</tr>
<tr>
<td style="text-align:left">&#x662F;&#x5426;&#x9700;&#x8981; Code Ownership Map&#xFF1F;</td>
<td style="text-align:left">MVP &#x4E0D;&#x9700;&#x8981;&#xFF08;&#x540E;&#x7EED;&#x5F15;&#x5165; code graph Diff&#xFF0C;&#x63D0;&#x5347; feature &#x72EC;&#x7ACB;&#x6027;&#xFF09;</td>
</tr>
<tr>
<td style="text-align:left">&#x5982;&#x4F55;&#x68C0;&#x6D4B;&#x4EE3;&#x7801;&#x51B2;&#x7A81;&#xFF1F;</td>
<td style="text-align:left">MVP &#x6682;&#x4E0D;&#x68C0;&#x6D4B;&#xFF0C;&#x76F4;&#x63A5;&#x6309;&#x7167; DAG merge&#xFF08;B-&gt;A&#xFF09;</td>
</tr>
<tr>
<td style="text-align:left">&#x662F;&#x5426;&#x5173;&#x8054;&#x5B8C;&#x6574;&#x7684; figma&#xFF1F;</td>
<td style="text-align:left">MVP &#x542F;&#x53D1;&#x5F0F;&#xFF0C;&#x6682;&#x4E0D;&#x5173;&#x8054;&#x5168;&#x90E8;&#xFF08;&#x540E;&#x7EED;&#x5173;&#x8054;&#x5B8C;&#x6574;&#x7684;&#xFF0C;&#x4F7F;&#x5F97; feature &#x66F4;&#x52A0;&#x5B8C;&#x5907;&#xFF09;</td>
</tr>
<tr>
<td style="text-align:left">&#x662F;&#x5426;&#x9700;&#x8981; Task DAG&#xFF1F;</td>
<td style="text-align:left">MVP &#x6682;&#x4E0D;&#x505A;&#xFF08;&#x540E;&#x7EED;&#x5173;&#x8054;&#x5B8C;&#x6574; Figma &#x540E;&#x8003;&#x8651;&#x505A;&#xFF09;</td>
</tr>
<tr>
<td style="text-align:left">Feature &#x5185;&#x600E;&#x4E48;&#x6267;&#x884C;&#xFF1F;</td>
<td style="text-align:left">Execution Plan&#xFF0C;&#x590D;&#x6742;&#x65F6;&#x5C40;&#x90E8;&#x591A; Agent</td>
</tr>
<tr>
<td style="text-align:left">&#x662F;&#x5426;&#x9891;&#x7E41; Merge&#xFF1F;</td>
<td style="text-align:left">&#x9ED8;&#x8BA4; Delayed Merge &#xFF08;&#x540E;&#x7EED;&#x5F15;&#x5165;&#x6E10;&#x8FDB;&#x5F0F;&#x5B50;&#x56FE; merge &#xFF0C;&#x63D0;&#x5347; merge &#x6548;&#x7387;&#xFF09;</td>
</tr>
<tr>
<td style="text-align:left">&#x5982;&#x4F55;&#x4FDD;&#x8BC1;&#x6700;&#x7EC8;&#x8D28;&#x91CF;&#xFF1F;</td>
<td style="text-align:left">Integration Tests + Independent Verifier</td>
</tr>
<tr>
<td style="text-align:left"><strong>&#x6574;&#x4E2A;&#x8BBE;&#x8BA1;&#x6700;&#x91CD;&#x8981;&#x7684;&#x4E09;&#x4E2A;&#x7ED3;&#x6784;&#x662F;&#xFF1A;</strong></td>
<td style="text-align:left"></td>
</tr>
</tbody>
</table>
<ol>
<li><strong>Feature DAG</strong>&#xFF1A;&#x89E3;&#x51B3;&#x505A;&#x4EC0;&#x4E48;&#x3001;&#x5148;&#x505A;&#x4EC0;&#x4E48;&#x3002;</li>
<li><strong>Execution Plan</strong>&#xFF1A;&#x89E3;&#x51B3;&#x4E00;&#x4E2A; Feature &#x600E;&#x4E48;&#x505A;&#x3001;&#x8C01;&#x6765;&#x505A;&#x3002;</li>
<li><strong>Integration Pipeline</strong>&#xFF1A;&#x89E3;&#x51B3;&#x72EC;&#x7ACB;&#x6210;&#x679C;&#x600E;&#x4E48;&#x7EC4;&#x5408;&#xFF0C;&#x4EE5;&#x53CA;&#x7EC4;&#x5408;&#x540E;&#x662F;&#x5426;&#x6B63;&#x786E;&#x3002;</li>
</ol>
`,e=[{level:1,title:"1. 总览：从自然语言需求到最终交付",children:[]},{level:1,title:"2. 需求分析与拆分：从业务规则到 Feature",children:[]},{level:1,title:"3. 拆分质量检查：评审 Feature 草案并冻结计划",children:[]},{level:1,title:"4. 全局调度：用 Feature DAG 管理依赖与状态",children:[]},{level:1,title:"5. 执行规划：从 Feature 到 Agent 分工",children:[]},{level:1,title:"6. 变更检查：从预计修改到实际 Git Diff",children:[]},{level:1,title:"7. 开发与集成：从隔离分支到合并、测试与验收",children:[]},{level:1,title:"8. 反馈支线：发现拆分问题后修正 Feature 并生成新版本",children:[{level:2,title:"8.1 影响分析：按执行状态选择修正方式",children:[]},{level:2,title:"8.2 计划版本：保留旧版并记录局部变更",children:[]},{level:2,title:"8.3 更新约束：保留执行基线并重新验证受影响节点",children:[]}]},{level:1,title:"9. 设计决策汇总",children:[]}];export{x as attributes,n as html,e as nestedHeaders};
