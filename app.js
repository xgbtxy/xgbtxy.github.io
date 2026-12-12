(function () {
  "use strict";

  var PRESETS = {
    light: {
      reduction: 36.7,
      speedup: 1.52,
      en: "Light Refactor",
      zh: "轻度重构"
    },
    balanced: {
      reduction: 58.0,
      speedup: 1.88,
      en: "Balanced Mixed",
      zh: "日常混合开发"
    },
    heavy: {
      reduction: 83.3,
      speedup: 2.36,
      en: "Heavy CI Logs",
      zh: "重度 CI 日志"
    }
  };

  function buildCargoPresetLog() {
    var crates = [
      "proc-macro2 v1.0.93", "unicode-ident v1.0.14", "quote v1.0.38", "syn v2.0.96",
      "serde v1.0.217", "serde_json v1.0.138", "memchr v2.7.4", "regex-syntax v0.8.5",
      "aho-corasick v1.1.3", "regex-automata v0.4.9", "regex v1.11.1", "tree-sitter v0.24.7",
      "rusqlite v0.32.1", "libsqlite3-sys v0.30.1", "walkdir v2.5.0", "ignore v0.4.23",
      "clap_lex v0.7.4", "clap_builder v4.5.27", "clap v4.5.27", "ap-atlas v2.96.0",
      "ap-splice v2.96.0", "ap-sieve v2.96.0", "ap-recall v2.96.0", "ap-baton v2.96.0"
    ];
    var testsA = [
      "atlas::tests::maps_rust_functions", "atlas::tests::maps_go_methods", "atlas::tests::maps_python_classes",
      "atlas::tests::skips_ignored_target_dir", "atlas::tests::handles_empty_module", "atlas::tests::stable_symbol_order",
      "splice::tests::computes_line_hash", "splice::tests::validates_single_hunk", "splice::tests::rejects_stale_anchor",
      "splice::tests::preserves_crlf_endings", "splice::tests::preserves_lf_endings", "splice::tests::atomic_tempfile_rename",
      "splice::tests::rollback_restores_original", "splice::tests::multi_file_edit_order", "splice::tests::parses_rust_enum_span",
      "splice::tests::parses_ts_interface_span", "splice::tests::parses_c_struct_span", "splice::tests::handles_unicode_comments",
      "recall::tests::bm25_exact_path_boost", "recall::tests::bm25_command_prefix_match", "recall::tests::respects_token_budget",
      "recall::tests::empty_store_returns_zero", "recall::tests::deduplicates_rule_ids", "recall::tests::handles_punctuation_query",
      "baton::tests::claims_disjoint_lease", "baton::tests::rejects_overlapping_owner", "baton::tests::expires_stale_ttl_lease",
      "baton::tests::renews_active_owner_lease", "baton::tests::capsule_under_500_tokens", "baton::tests::worktree_shared_lockfile"
    ];
    var testsB = [
      "sieve::tests::indexes_utf8_stream", "sieve::tests::search_finds_exact_token", "sieve::tests::peek_returns_line_range",
      "sieve::tests::strips_ansi_escape_codes", "sieve::tests::deduplicates_warning_burst", "sieve::tests::preserves_exit_code_nonzero",
      "sieve::tests::negative_control_small_stdout", "sieve::tests::handles_jsonl_array_rows", "sieve::tests::handles_csv_header_digest",
      "sieve::tests::bounds_digest_bytes", "guard::tests::detects_vacuous_assert_true", "guard::tests::checks_contract_schema",
      "guard::tests::flags_unbounded_loop", "guard::tests::clean_pass_zero_warnings", "probe::tests::smoke_cli_exit_zero",
      "probe::tests::slices_failing_frame", "probe::tests::mutation_operator_swap", "probe::tests::restores_mutated_source",
      "cli::tests::help_flag_fast_path", "cli::tests::version_prints_semver", "cli::tests::json_output_valid",
      "cli::tests::raw_mode_passthrough", "cli::tests::handles_missing_file_code_2", "cli::tests::handles_invalid_arg_code_2"
    ];

    var lines = [];
    for (var i = 0; i < crates.length; i++) {
      lines.push("   Compiling " + crates[i]);
    }
    lines.push("    Finished `test` profile [unoptimized + debuginfo] target(s) in 4.82s");
    lines.push("     Running unittests src/lib.rs (target/debug/deps/ap_core-91d4a7b2e0)");
    lines.push("");
    lines.push("running 56 tests");
    for (var a = 0; a < testsA.length; a++) {
      lines.push("test " + testsA[a] + " ... ok");
    }
    lines.push("test splice::tests::hash_anchor_drift ... FAILED");
    for (var b = 0; b < testsB.length; b++) {
      lines.push("test " + testsB[b] + " ... ok");
    }
    lines.push("test sieve::tests::fts5_truncation_boundary ... FAILED");
    lines.push("");
    lines.push("failures:");
    lines.push("");
    lines.push("---- splice::tests::hash_anchor_drift stdout ----");
    lines.push("thread 'splice::tests::hash_anchor_drift' panicked at crates/ap-splice/src/anchor.rs:148:9:");
    lines.push("assertion `left == right` failed: shifted anchor must fail closed");
    lines.push("  left: Ok(Applied { edits: 1 })");
    lines.push(" right: Err(AnchorMismatch { line: 42, expected: \"a3\", actual: \"7c\" })");
    lines.push("note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace");
    lines.push("");
    lines.push("---- sieve::tests::fts5_truncation_boundary stdout ----");
    lines.push("thread 'sieve::tests::fts5_truncation_boundary' panicked at crates/ap-sieve/src/digest.rs:219:5:");
    lines.push("assertion failed: digest.contains(\"error[E0308]\") — buried compiler error dropped near chunk boundary");
    lines.push("");
    lines.push("failures:");
    lines.push("    sieve::tests::fts5_truncation_boundary");
    lines.push("    splice::tests::hash_anchor_drift");
    lines.push("");
    lines.push("test result: FAILED. 54 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.41s");
    lines.push("error: test failed, to rerun pass `--lib`");
    return lines.join("\n");
  }

  function buildPytestPresetLog() {
    var suites = [
      "tests/test_dag_schema.py::test_valid_disjoint_graph",
      "tests/test_dag_schema.py::test_rejects_cycle_edge",
      "tests/test_dag_schema.py::test_rejects_overlapping_globs",
      "tests/test_dag_schema.py::test_requires_explicit_owner",
      "tests/test_dag_schema.py::test_validates_timeout_bounds",
      "tests/test_dag_schema.py::test_rejects_unknown_extra_field",
      "tests/test_dag_schema.py::test_serializes_canonical_json",
      "tests/test_dag_schema.py::test_empty_tasks_list_rejected",
      "tests/test_sieve_recipes.py::test_cargo_recipe_keeps_panics",
      "tests/test_sieve_recipes.py::test_pytest_recipe_keeps_assertions",
      "tests/test_sieve_recipes.py::test_jsonl_recipe_counts_records",
      "tests/test_sieve_recipes.py::test_csv_recipe_keeps_header",
      "tests/test_sieve_recipes.py::test_handles_empty_stdin",
      "tests/test_sieve_recipes.py::test_negative_control_threshold",
      "tests/test_sieve_recipes.py::test_preserves_unicode_symbols",
      "tests/test_sieve_recipes.py::test_deterministic_digest_hash",
      "tests/test_hashline.py::test_parses_anchor_prefix",
      "tests/test_hashline.py::test_verifies_two_hex_digest",
      "tests/test_hashline.py::test_rejects_modified_target_line",
      "tests/test_hashline.py::test_preserves_trailing_newline",
      "tests/test_hashline.py::test_handles_crlf_windows_files",
      "tests/test_hashline.py::test_multi_hunk_non_overlapping",
      "tests/test_leases.py::test_acquire_new_lease",
      "tests/test_leases.py::test_block_conflicting_owner",
      "tests/test_leases.py::test_release_clears_lock_record",
      "tests/test_leases.py::test_ttl_expiry_reclaims_lock",
      "tests/test_leases.py::test_concurrent_worktree_isolation",
      "tests/test_bench_runner.py::test_parses_trace_jsonl",
      "tests/test_bench_runner.py::test_computes_median_p95",
      "tests/test_bench_runner.py::test_emits_markdown_summary",
      "tests/test_bench_runner.py::test_skips_missing_optional_tool",
      "tests/test_bench_runner.py::test_reports_raw_vs_sieved_bytes",
      "tests/test_async_stream.py::test_stream_yields_ordered_chunks",
      "tests/test_async_stream.py::test_stream_handles_backpressure",
      "tests/test_async_stream.py::test_stream_cancels_on_timeout",
      "tests/test_async_stream.py::test_stream_closes_transport_cleanly",
      "tests/test_async_stream.py::test_client_retry_exponential_backoff",
      "tests/test_async_stream.py::test_client_headers_case_insensitive",
      "tests/test_async_stream.py::test_decoder_ignores_keepalive_comments",
      "tests/test_async_stream.py::test_decoder_splits_multibyte_utf8"
    ];

    var lines = [
      "============================= test session starts =============================",
      "platform linux -- Python 3.12.7, pytest-8.3.4, pluggy-1.5.0 -- /usr/bin/python3",
      "cachedir: .pytest_cache",
      "rootdir: /workspace/ap-harness-lite",
      "plugins: asyncio-0.25.0, anyio-4.7.0",
      "collected 42 items",
      ""
    ];
    for (var i = 0; i < suites.length; i++) {
      var pct = Math.round(((i + 1) / 42) * 100);
      lines.push(suites[i] + " PASSED [" + (pct < 10 ? " " : "") + pct + "%]");
      if (i === 18) {
        lines.push("tests/test_async_stream.py::test_async_gen_aclose_on_break FAILED [ 47%]");
      }
      if (i === 33) {
        lines.push("tests/test_dag_schema.py::test_path_overlap_windows_sep FAILED [ 83%]");
      }
    }
    lines.push("");
    lines.push("================================== FAILURES ===================================");
    lines.push("_____________________ test_async_gen_aclose_on_break __________________________");
    lines.push("tests/test_async_stream.py:114: in test_async_gen_aclose_on_break");
    lines.push("    assert transport.open_streams == 0");
    lines.push("E   AssertionError: expected async generator aclose() to release stream handle");
    lines.push("E   assert 1 == 0");
    lines.push("E    +  where 1 = <MockTransport open_streams=1>.open_streams");
    lines.push("______________________ test_path_overlap_windows_sep __________________________");
    lines.push("tests/test_dag_schema.py:89: in test_path_overlap_windows_sep");
    lines.push("    validate_disjoint_paths([\"src/lib.rs\"], [\"src\\\\lib.rs\"])");
    lines.push("harness/dag_validator.py:63: in validate_disjoint_paths");
    lines.push("    raise ValueError(f\"duplicate path scope: {norm}\")");
    lines.push("E   AssertionError: Failed to normalize backslash path separator before disjoint check");
    lines.push("=========================== short test summary info ===========================");
    lines.push("FAILED tests/test_async_stream.py::test_async_gen_aclose_on_break - AssertionError: assert 1 == 0");
    lines.push("FAILED tests/test_dag_schema.py::test_path_overlap_windows_sep - AssertionError: Failed to normalize backslash path separator");
    lines.push("========================= 2 failed, 40 passed in 1.94s ========================");
    return lines.join("\n");
  }

  function buildGoPresetLog() {
    var goTests = [
      "TestBucketPutGet", "TestBucketDeleteKey", "TestBucketCursorSeek", "TestBucketCursorPrevNext",
      "TestBucketNestedCreate", "TestBucketForEachOrder", "TestTxRollbackLeavesClean", "TestTxCommitDurableSync",
      "TestPageAllocFreeList", "TestPageCoalesceAdjacent", "TestMetaChecksumVerify", "TestMetaAlternateWrite",
      "TestCodecWriteHeaderStackless", "TestCodecWriteBodyChunked", "TestCodecReuseBufferPool", "TestCodecZeroAllocPath",
      "TestSchemaValidateMountOpts", "TestSchemaValidateLinuxResources", "TestSchemaValidateSeccompSyscalls", "TestSchemaRejectUnknownCap",
      "TestLeaseAcquireDisjoint", "TestLeaseRenewActiveTTL", "TestLeaseReleaseIdempotent", "TestLeaseContentionReturnsErr",
      "TestRingBufferWrapAround", "TestRingBufferEmptyDrain", "TestChecksumCRC32Table", "TestSnapshotCopyConsistent"
    ];

    var lines = [
      "go: downloading github.com/stretchr/testify v1.10.0",
      "go: downloading golang.org/x/sys v0.29.0",
      "# github.com/example/storage-harness/pkg/store",
      "=== RUN   TestSuiteInit",
      "--- PASS: TestSuiteInit (0.00s)"
    ];
    for (var i = 0; i < goTests.length; i++) {
      lines.push("=== RUN   " + goTests[i]);
      lines.push("--- PASS: " + goTests[i] + " (0.01s)");
      if (i === 14) {
        lines.push("=== RUN   TestLeaseExpiryConcurrent");
        lines.push("==================");
        lines.push("WARNING: DATA RACE");
        lines.push("Write at 0x00c00018a098 by goroutine 42:");
        lines.push("  github.com/example/storage-harness/pkg/lease.(*Table).Sweep()");
        lines.push("      /workspace/pkg/lease/table.go:118 +0x8c");
        lines.push("Previous read at 0x00c00018a098 by goroutine 39:");
        lines.push("  github.com/example/storage-harness/pkg/lease.(*Table).Claim()");
        lines.push("      /workspace/pkg/lease/table.go:74 +0x54");
        lines.push("==================");
        lines.push("    table_test.go:92: race detector tripped during concurrent TTL sweep");
        lines.push("--- FAIL: TestLeaseExpiryConcurrent (0.04s)");
      }
      if (i === 23) {
        lines.push("=== RUN   TestOverflowPageBoundsCheck");
        lines.push("    freelist_test.go:205: expected ErrCorruptOverflowPage for count=65535, got nil");
        lines.push("--- FAIL: TestOverflowPageBoundsCheck (0.02s)");
      }
    }
    lines.push("FAIL");
    lines.push("FAIL\tgithub.com/example/storage-harness/pkg/lease\t0.382s");
    lines.push("ok  \tgithub.com/example/storage-harness/pkg/codec\t0.114s");
    lines.push("ok  \tgithub.com/example/storage-harness/pkg/schema\t0.091s");
    lines.push("FAIL");
    lines.push("exit status 1");
    return lines.join("\n");
  }

  var SIEVE_PRESETS = {
    cargo: {
      cmd: "cargo test",
      log: buildCargoPresetLog()
    },
    pytest: {
      cmd: "pytest -vv",
      log: buildPytestPresetLog()
    },
    go: {
      cmd: "go test -race -v ./...",
      log: buildGoPresetLog()
    }
  };

  var I18N = {
    en: {
      nav_x402: "x402 Store",
      nav_ap_product: "ap Product",
      nav_privacy: "Privacy",
      nav_terms: "Terms & Refunds",
      store_kicker: "Live x402 v2 Agent Store · $0 Sample -> $0.01–$0.02 USDC",
      store_title: "Live Paid MCP Endpoints & Browserless Actors",
      store_desc: "No signup, no API key. Inspect output schemas free via ?sample=true (or live /scan & /api/catalog), wire Streamable HTTP /mcp into Claude/Cursor, or settle per call in Base / Solana USDC.",
      store_workers_title: "1. Live Endpoints & Public Apify Store Actors",
      store_mcp_title: "2. Wire Streamable HTTP /mcp (Claude / Cursor)",
      store_curl_title: "3. Test Free ($0) in 10 Seconds via curl",
      store_cta_guide: "60-Second Quickstart Guide ->",
      nav_ecosystem: "Ecosystem",
      eco_kicker: "MIT Open-Source Portfolio · 26 Indexed Repos",
      eco_title: "Open-Source Tool & MCP Ecosystem",
      eco_desc: "Filter flagship zero-dependency MIT repositories across pure-Rust agent primitives, Cloudflare x402 v2 MCP Workers, deterministic AI FinOps/safety guards, and keyless DeFi forensics.",
      eco_all_repos: "All 26 Public Repos ->",
      eco_cat_all: "All (12)",
      eco_cat_rust: "Rust & MCP (3)",
      eco_cat_x402: "Cloudflare x402 (3)",
      eco_cat_safety: "AI Safety & FinOps (3)",
      eco_cat_defi: "DeFi & Chain Guards (3)",
      nav_quickstart: "Quickstart",
      qs_kicker: "30-Second Setup · ap v2.117.0",
      qs_title: "One-Command Install, EU CRA + PQC CBOM Scan & Scoped MCP Explorer",
      qs_desc: "Install via Homebrew Tap, Scoop Bucket, Docker OCI, antigravity-sdk, or the 17.7 KiB VS Code/Cursor VSIX; run offline EU CRA --cra-pack (CycloneDX 1.6 SBOM+CBOM & Art. 14 scaffolds) + 10-language PQC CBOM + 28 CWE/MCP/Agent-Exploit/Poison rules + offline SOC 2/CISA/OWASP MCP compliance reports or 8/8 coding-agent ap usage audits; or pick a fail-closed MCP profile cutting turn-1 schema bytes by up to 96.0%.",
      qs_read_essay: "Explore v2.117.0 Release ->",
      qs_install_title: "1. Install or Wire MCP",
      qs_profile_title: "2. Pick Fail-Closed MCP Profile (Live v2.117.0)",
      qs_copy: "Copy",
      qs_stat_bytes: "Schema Bytes",
      qs_stat_save: "vs. full (36,887 B)",
      qs_stat_tok: "Est. Prefix (ceil B/4)",
      nav_estimator: "Estimator",
      nav_sieve: "Sieve Demo",
      nav_essays: "Essays",
      nav_record: "Track Record",
      nav_demos: "Demos",
      nav_kit: "Lite Kit",
      nav_tip: "Support / Tip",
      nav_home: "Overview",
      hero_status: "MIT · Pure Rust · ap v2.117.0 (2,132 dls · 101 rels · 64 MB Cache + BLAKE3 EU CRA + Batch DAG + 28 Rules + VSIX) · 14 MCP Registry · 139 PR/IETF (27 ASF) · 53 Lean 4 · 13 Demos · 40 Essays",
      hero_title: "Yan Chen (xgbtxy)",
      hero_sub:
        "Independent Rust & AI tooling builder focused on deterministic coding-agent primitives, upstream open-source fixes, and formal internet standards verification.",
      hero_quote:
        "\"I don't think technology has walls anymore—we're in the best era to learn quickly, pick up useful information, and build the right thing at the right time, hhh.\"",
      hero_pill_essay: "Flagship Essay",
      proof_1_label: "xgbtxy/ap · 2,132 dls (101 rels) · 64 MB Cache + BLAKE3 EU CRA + 28 Rules + winget#498893",
      proof_2_label: "121 mainline merges across 72 repos (lz4#2259, echo#3250, fastmcp#7101, otel-spec#5429, otel-genai#746, mcp-go#1454 & 27 ASF) + 18 IETF errata",
      proof_3_label: "14 Official MCP Registry · 5 x402 Workers · 2 Public Apify Store Actors",
      proof_4_label: "Technical essays · 13 isolated 1080p demos (incl. Ep 14 & Ep 13)",
      est_kicker: "Interactive Benchmark Calculator",
      est_title: "ap Context-Waste & Token-Savings Estimator",
      est_desc:
        "Model monthly input-token overhead avoided by symbol-scoped AST reads, SQLite FTS5 log sieving, and Hashline edits.",
      est_controls_title: "Workload Parameters",
      preset_light_name: "Light Refactor",
      preset_balanced_name: "Balanced Mixed",
      preset_heavy_name: "Heavy CI Logs",
      lbl_turns: "Daily Agent Turns",
      lbl_context: "Avg Context / Log Read per Turn",
      lbl_price: "Model Input Price (per 1M tokens)",
      est_output_title: "Projected Monthly Impact (30-Day Window)",
      kpi_tokens_lbl: "Est. Monthly Tokens Saved",
      kpi_cost_lbl: "Est. Monthly Cost Saved",
      kpi_speed_lbl: "Projected Speedup Range",
      kpi_speed_sub: "Empirical v2.94.0 bounds",
      bar_baseline_lbl: "Monthly baseline input",
      bar_saved_lbl: "Estimated reduction",
      est_disclaimer:
        "Honest benchmark note: Estimates use empirical trace bounds (101,108 tool-call traces on xgbtxy/ap v2.94.0, 36.7%–83.3% token-waste reduction, 1.52x–2.36x speedup). Actual savings depend on repo size and task mix; run ap bench locally—including its negative controls—to measure your own repo.",
      code_qs_title: "ap v2.117.0 Quickstart (Direct CLI · Zero MCP Schema Overhead)",
      btn_copy: "Copy",
      btn_copied: "Copied",
      btn_copy_addr: "Copy Address",
      sieve_kicker: "Interactive Client-Side Playground · 100% Local JS",
      sieve_title: "Try ap sieve Log Compression",
      sieve_desc:
        "Test how deterministic log sieving strips repetitive passing/build noise while preserving failure frames, tracebacks, and data-race stacks. Runs 100% locally in your browser—zero network calls.",
      sieve_in_title: "Raw Terminal / CI Log Input",
      sieve_preset_cargo: "Cargo Test Failure",
      sieve_preset_cargo_meta: "Rust · 2 failures",
      sieve_preset_pytest: "Pytest Traceback Flood",
      sieve_preset_pytest_meta: "Python · 2 tracebacks",
      sieve_preset_go: "Go Test Race + Build Log",
      sieve_preset_go_meta: "Go · DATA RACE",
      sieve_input_lbl: "Edit preset or paste any raw log:",
      sieve_placeholder: "Paste raw cargo test, pytest, go test, or CI log output here...",
      sieve_reset: "Reset Preset",
      sieve_out_title: "Deterministic Sieved Digest Preview",
      sieve_kpi_raw: "Raw Size / Est. Tokens",
      sieve_kpi_digest: "Sieved Digest / Tokens",
      sieve_kpi_saved: "Context Saved",
      sieve_bar_retained: "Digest retained",
      sieve_bar_saved: "Noise collapsed to FTS5",
      sieve_digest_title: "Sieved Digest Output (Verbatim Indexed in FTS5)",
      sieve_cli_title: "Run Locally With ap v2.117.0",
      essays_kicker: "Engineering Notes · Long-Form",
      essays_title: "Featured Essays",
      essays_desc:
        "Deep-dive writeups on deterministic coding-agent substrates, zero-false-positive upstream OSS verification, IETF RFC errata, and honest negative controls.",
      essay3_title:
        "What Microsoft FreeHand (arXiv:2612.02442) Got Right About Minimal Harnesses—And Why Native Windows Still Needs Deterministic Primitives",
      essay3_sub:
        "Comparing microsoft/FreeHand's single-bash, zero-MCP-schema-tax runtime with xgbtxy/ap v2.94.0's pure-Rust Windows-native substrate (ap-winjob Win32 Job Objects, SQLite FTS5 sieve/recall, and Hashline AST edits)—with honest trade-offs and negative controls.",
      essay3_hl_1: "FreeHand gain across 5 benchmarks",
      essay3_hl_2: "Win32 Job Objects vs POSIX killpg",
      essay3_hl_3: "cargo test log cut via FTS5 ap sieve",
      essay3_hl_4: "upstream PRs & green CI 47465666416",
      essay3_short_link: "Essay #3: FreeHand vs ap",
      essay1_title:
        "Stop Scripting How Your Coding Agent Thinks — Make the Tool Substrate Deterministic Instead",
      essay1_sub:
        "Lessons from auditing 101,108 coding-agent tool calls, shipping 80 merged upstream PRs across Go/Rust/Python, and building a zero-dependency Rust harness (xgbtxy/ap + ap-harness-lite).",
      essay2_title:
        "80 Merged Upstream PRs & 3 Verified IETF RFC Errata: Why Zero-False-Positive Local Checks Earn Maintainer Trust",
      essay2_sub:
        "Why busy maintainers merge small, test-backed diffs across Apache, CNCF, OCI, HTTP, and AI SDK repos—plus spotting an unclosed CDDL brace in RFC 8995 §5.7 (EID 9352) and a 4-rule local pre-flight checklist.",
      essay2_hl_1: "merged across Apache, CNCF, OCI & AI SDKs",
      essay2_hl_2: "IETF RFC errata · 0 Held · 0 Rejected",
      essay2_hl_3: "local pre-flight checklist before PR",
      essay2_hl_4: "when NOT to open a micro-PR",
      essay1_short_link: "Essay #1: Deterministic Harness",
      essay2_short_link: "Essay #2: 80 PRs & IETF Errata",
      essay_hl_1: "tool-call traces audited",
      essay_hl_2: "cargo test log cut (32.3 KB -> 1.3 KB)",
      essay_hl_3: "verified upstream PRs & 3 IETF errata",
      essay_hl_4: "includes when NOT to use ap",
      essay_read_cta: "Read Full Essay ->",
      essay_all_cta: "All Essays ->",
      essay_rss_cta: "RSS Feed (feed.xml)",
      rec_kicker: "Verified Public Artifacts",
      rec_title: "Engineering Track Record",
      rec_desc:
        "Every item below maps to a public repository, merged upstream pull request, or authoritative standards record.",
      flagship_desc:
        "Single pure-Rust binary uniting 7 core crates (atlas, splice, probe, sieve, guard, recall, baton), 8 compiled Tree-sitter grammars (C/C++20/Go/JS/Py/Rust/Solidity/TS) + native Vyper (.vy/.vyi) & Move (.move) analyzers, depth-4 inter-procedural Solidity/Vyper CEI tracing (C3 super dispatch + typed using-for), embedded SQLite FTS5 sieve + co-read recall graph, 39 stdio MCP tools, 438 Rust tests, dual 5-platform .mcpb + multi-arch GHCR OCI distribution, and 100% community profile health via xgbtxy/.github.",
      x402_stack_desc:
        "Five stateless Streamable HTTP MCP Workers on Cloudflare: cf-x402-mcp v0.4.2 (Base USDC, 97/97 tests, 4.8 KB secret compaction, submitted to PayAPI Market pending_review), coingecko-longtail-agent v0.5.1 (Solana USDC, 77/77 tests + live 3/3, CoinGecko Pro megafilter, /price-check swap gate, /why-moved wash forensics, Solana Actions v2 Blinks & gold-402#576 merged), base-stock-sentinel-mcp v0.3.1 (478 Base B20 equities, 62/62 tests, AgentCore/Bazaar v2, PayAPI Market pending_review, x402scan & gold-402#578 merged), solana-perps-pred-sentinel v0.2.0 (Solana L1 Anchor JLP/Drift verifier + Base secondary rail, 55/55 tests, x402scan), and solana-lp-backtester-mcp v0.1.0 (Solana LP planner & DEX backtester, 59/59 tests, Glama MCP & Official MCP Registry #14) — alongside 2 live public Apify Store Standby /mcp PPE Actors, io.github.xgbtxy/ap, delphi-evidence-miner (50/3 markets, 52/10 judged, 0/10 strikes), and 4 zero-dep .mcpb bundles.",
      oag_desc:
        "Guardrail and deterministic verification layer for open agentic web workflows, with live interactive demo and upstream integration PR.",
      fcg_desc:
        "Context-budget and workspace guardrail for Atlassian Forge agentic workflows with deterministic verification and green CI.",
      c9_desc:
        "Deterministic Fearless Draft & Macro Scouting engine, MCP server (3 tools), and browser workbench built on synthetic fixtures.",
      slo_desc:
        "Static 6h Git-backed Solana long-tail forensics observatory: 153 live pools, batched Mainnet RPC SPL/Token-2022 mint audits (111 mints), wash-volume detection & frameless SVG embed cards.",
      psc_desc:
        "Self-hosted 12-model AI CostGuard, deterministic 80/20 hybrid LLM router, monthly budget redline guard, Streamable HTTP MCP (POST /mcp) & x402 v2 loopback container for Pi SoloHost.",
      bsco_desc:
        "310-line Substrate SCALE decoder for Subtensor Finney Mainnet L1 RPC, 134-subnet dTAO AMM slippage & operator-cluster auditor, live SN64 Chutes TEE vs. centralized LLM TCO comparator & Streamable HTTP MCP.",
      oac_desc:
        "Zero-dep Open Agentic Website (OAW MVP 0.3, W3C WebMCP, NANDA, replay-guarded MessageChannel bridge & Streamable HTTP MCP) with 1-click Railway deployment (railway.toml + Dockerfile), 7/7 check_partner.mjs, and 12-model CostGuard & x402 vs. Stripe engine.",
      bss_desc:
        "Stateless Cloudflare Worker MCP server (v0.3.1, 5 tools + free GET /api/catalog, 62/62 Vitest, AgentCore/Bazaar v2, submitted to PayAPI Market pending_review) across 478 paginated Coinbase Base B20 tokenized US equities: corporate-action multiplier != 1 drift radar (incl. SNDKc 8x), GeckoTerminal + DexScreener fallback, Base USDC x402 v2 settlement, and KKT/TWAP routing.",
      spps_desc:
        "Stateless Cloudflare Worker MCP server (6 paid tools + free catalog, 55/55 Vitest) decoding Jupiter JLP Pool & 6 Custody accounts on Solana Mainnet-Beta L1, pre-trade leverage risk guard, Base secondary rail, Polymarket CLOB orderbook audit, Solana USDC x402 v2 settlement, and unsigned Memo v2 digests.",
      dem_desc:
        "Zero-private-key verifiable evidence-mining agent for Gensyn x Delphi prediction markets (50/3 markets, 52/10 judged, 0/10 strikes, positive standing yield) with atomic opposing-direction locks, deterministic SHA-256 idempotency, and primary-source URL reachability checks.",
      aar_desc:
        "Zero-dependency Node 20 MCP bundle (4 stdio tools, 0 network calls) for 5-class AI agent behavioral attribution, exact closed-form linear SHAP forensics, and prefix-by-prefix rogue early warning (io.github.xgbtxy/agent-attribution-radar).",
      fam_desc:
        "Zero-dependency Node 20 HTTP 402 pay-as-you-go LLM metering gateway & MCP bundle (4 stdio tools) with constant-time SHA-256 HTLC preimage verification over Nervos Fiber Network P2P channels (CKB Shannons & USDI · io.github.xgbtxy/fiber-ai-meter).",
      toag_desc:
        "Zero-key pre-signature risk guard for @ston-fi/omniston-sdk RFQ quotes, TON Jetton authority auditor, and STON.fi constant-product pool depth scanner (4 stdio tools, SHA-256 receipts · io.github.xgbtxy/ton-omniston-ai-guard).",
      spfg_desc:
        "Keyless Solana Mainnet-Beta L1 JLP vault byte decoder, perpetual funding/basis squeeze scorer across 172 live contracts, and Polymarket Gamma cross-market event-divergence guard (4 stdio tools · io.github.xgbtxy/solana-perps-funding-guard).",
      chip_audit: "cached ap audit (10.03s -> 416ms)",
      chip_recall: "10k-rule FTS5 ap recall (20.57ms -> 0.33ms)",
      chip_mut: "mutation-kill improvement",
      chip_shield: "content-hashed anchors + TTL file leases",
      sub_prs: "139 Verified Upstream PR & IETF Artifacts Across 73 Organizations (121 Mainline Merges Across 72 Repos incl. lz4/lz4#2259, labstack/echo#3250, PrefectHQ/fastmcp#7101, open-telemetry/opentelemetry-specification#5429, open-telemetry/semantic-conventions-genai#746, mark3labs/mcp-go#1454, envoyproxy/envoy#49961, apache/opendal#9742, vektah/gqlparser#546 & 27 ASF / 11 OpenDAL + 18 Verified IETF Errata)",
      recent_prs_label: "Fresh Verified Merges · 2026-12-09 / 12-12",
      pr_lz4_2259_desc: "Guard --list contentSize overflow and legacy progress division in lz4io",
      pr_echo_3250_desc: "Clone TLSConfig in StartTLS instead of mutating caller config",
      pr_fastmcp_7101_desc: "Convert OpenAPI subschemas under Draft 2020-12 applicator keywords",
      pr_otel_genai_746_desc: "Scope gen_ai.client.operation.duration to explicitly listed operations",
      pr_otel_spec_5429_desc: "Specify Boolean Values -> AnyValue.bool_value mapping in AnyValue conversion rules",
      pr_mcp_go_1454_desc: "Fix SSE event field whitespace handling and preserve leading empty data lines",
      pr_envoy_49961_desc: "Harden integer bounds and 64-bit offset arithmetic in thrift_proxy decoders",
      pr_gqlparser_546_desc: "Lexer rejects numbers followed by '.' or a NameStart character",
      pr_echo_3251_desc: "Invoke CSRFConfig.ErrorHandler on Sec-Fetch-Site rejections",
      pr_opendal_9742_desc: "Align conditional stat and read semantics with the portable contract in services/http",
      pr_opendal_9740_desc: "Align blob and LFS read range semantics with BytesRange in services/git",
      pr_prefect_24103_desc: "Raise httpcore.ConnectTimeout instead of AssertionError when SSRF-protected connect_tcp timeout expires",
      pr_opendal_9723_desc: "Align directory error mapping and Windows delete in services/compfs with services/fs",
      pr_validator_1720_desc: "Validate multiple extensions with unique singletons in strict BCP 47 language tags",
      pr_iceberg_2803_desc: "Enforce required-column check and support variant in UpdateSchema.AddColumn",
      pr_prom_2271_desc: "Handle Content-Encoding list and 405 Allow header per RFC 9110 in exp/api/remote",
      pr_gimli_941_desc: "Check row index for empty slots in UnitIndex::find",
      pr_ojg_326_desc: "Validate decimal point in gen.Parser and tokenizers",
      pr_otel_9691_desc: "Preserve comma byte count on duplicate key overwrite in baggage.Parse",
      pr_gimli_1044_desc: "Allow empty Mach-O exports trie in NodeIterator while rejecting truncated root",
      pr_grpc_7774_desc: "Validate components.security_schemes keys against OpenAPI component name pattern",
      pr_spiffe_452_desc: "Harden SPIFFE URI validation against spec edge cases",
      pr_gimli_1039_desc: "Check full raw thunk value for null terminator in PE ImportThunkList",
      pr_valkey_236_desc: "Strip json tag options when parsing struct schema in om",
      pr_valkey_desc: "Guard prefix and slot bounds in valkeylock onInvalidations",
      pr_agentic_web_desc: "Add Open Agentic Guard node to agentic_websites.md",
      pr_oksvg_desc: "Support uppercase E and explicit + exponents in SVG path numbers",
      pr_grpc_gateway_desc: "Do not emit OpenAPIv3 tags for services with no HTTP operations",
      pr_opendal_desc: "Preserve configured root directory on fs root delete",
      pr_black_desc: "Recognize lazy imports after colons, semicolons & continuations",
      pr_iceberg_desc: "Preserve nested column path in SanitizeExpression",
      pr_cloudevents_desc: "Align protobuf format snippets with cloudevents.proto",
      pr_otel_desc: "Combine tracestate headers & ignore OWS-only members",
      pr_bbolt_desc: "CNCF storage engine overflow-page corruption check",
      pr_oci_desc: "OCI container runtime schema fix",
      pr_a2a_desc: "A2A SDK async generator cleanup",
      pr_fasthttp_desc: "Stackless codec writes optimization",
      eco_apache_title: "Apache Software Foundation",
      eco_cncf_title: "CNCF, OCI & Cloud-Native",
      eco_ai_title: "AI Runtimes, Agent SDKs & Data",
      eco_core_title: "Core Runtimes, HTTP, Codecs & Specs",
      sub_rfc: "18 Officially Verified IETF RFC Technical Errata (0 Rejected · 4 Area Directors)",
      rfc_1_note: "Verified technical erratum on RFC 9983 Section 4.2.",
      rfc_2_note: "Verified technical erratum on RFC 10041 Section 4.2.5.",
      rfc_3_note: "Verified CDDL syntax erratum on RFC 8995 Section 5.7 (OPS Area).",
      research_note:
        "Formal verification & standards filings: Lean 4 JSP-000404 (53 theorems verified with 0 errors/0 sorry on GitHub Actions Run 48907363955 in xgbtxy/formal-papers); public technical comments submitted (2026-12-09) to NIST SP 800-108 Rev. 2 (Pre-Draft Call) & NIST SP 2400-102e2026 (Initial Public Draft, DOI 10.6028/NIST.SP.2400-102e2026.ipd), signed individual Google CLA, and submitted an OpenSSF / LF Alpha-Omega Q1 2027 grant inquiry (under review). Additional independent systems manuscripts are under peer review — public identity indexed via ORCID 0009-0003-3963-6428.",
      demos_kicker: "YouTube · Isolated 1080p Terminal Captures",
      demos_title: "13 Public Technical Demos",
      demos_desc:
        "Short, narrated terminal walkthroughs recorded strictly on public repositories with reproducible CLI output.",
      ep1_title: "xgbtxy/ap Pure-Rust Agent Primitives Overview",
      ep1_desc: "End-to-end bilingual demo cutting agent context bloat with single-binary AST & FTS5 primitives.",
      ep2_title: "RFC 8995 EID 9352 & Upstream OSS Merges",
      ep2_desc: "Zero-false-positive verification discipline applied to IETF specifications and mainline OSS PRs.",
      ep3_title: "4 Deterministic Rust Harness Primitives",
      ep3_desc: "Why deterministic local tools beat prompt-heavy orchestration wrappers across multi-turn coding loops.",
      ep4_title: "ap v2.93.0 Speedups & File-Lease Shield",
      ep4_desc: "Walkthrough of 24.1x cached audit, 62.3x recall, and cooperative multi-agent file leases.",
      ep5_title: "4 Pure-Rust Multi-Agent Architecture Patterns",
      ep5_desc: "Sanitized live CLI traces of ap baton claim, Hashline anchors, and bounded handoff capsules.",
      ep6_title: "95.9% Less Log Context: ap sieve + Lite Kit",
      ep6_desc: "Live 597-line cargo log demo (32,258 B -> 1,307 B FTS5), 14/14 Task-DAG checks & <1.2 KB negative control.",
      ep8_title: "78.8% Less MCP Schema: Scoped Profiles + Git-Diff AST Surface",
      ep8_desc: "Live ap mcp --profile scoped (-78.8%) & deferred (-95.9%) prefix_sha256 pinning, plus ap atlas surface --diff-ref [GUARD_REGRESSION] audit.",
      ep9_title: "Zero-Token CWE Scanner, SARIF Action & 8/8 Agent Cache-Cliff Audit",
      ep9_desc: "Real-binary ap v2.111.0 + cb6d38b demo: 25.4 ms 14-rule CWE + SARIF 2.1.0, --diff-ref + --rulepack, SHA-256 Action, read-only Cursor state.vscdb & <5m cache-cliff audit.",
      ep10_title: "Offline 10-Lang PQC CBOM (rustls 2.87s), 5 MCP Guardrails & 17.7 KiB VSIX",
      ep10_desc: "Real-binary ap v2.112.0 demo: 192-file rustls CycloneDX 1.6 CBOM (17 assets / 149 call sites), 5/5 SDK-gated AP-MCP-001..005 smoke test, Workspace-Trust VSIX & GitHub Action.",
      ep11_title: "Offline EU CRA Evidence Pack (--cra-pack), 4 Agent Guardrails & 17.7 KiB VSIX",
      ep11_desc: "Real-binary ap v2.114.0 demo: 141-file self-scan in 9.134s (95,140 B CycloneDX 1.6 SBOM+CBOM, Art. 14 24h/72h scaffolds, 5/5 MANIFEST.sha256), 4/4 agent escape guardrails (25 rules) & Workspace-Trust VSIX.",
      ep12_title: "Fail-Closed Verification: x402 MCP + Solana L1 JLP + TokenRadar + ap CI Gates",
      ep12_desc: "Live 1080p terminal walkthrough verifying HTTP 402 MCP endpoint discovery & auditing, Solana L1 Jupiter JLP binary decoding, TokenRadar 80/20 hybrid routing, and deterministic ap CI security gates.",
      ep13_title: "ap v2.115.0: -97.3% Targeted Output Cut & AP-AGENT-POISON-001..003",
      ep13_desc: "Real-binary ap v2.115.0 demo: 376.6 ms (-97.3% / 37.5x) targeted AST/sieve cut on ap-harness-lite, 8-file (62,689 B) poison fixture (5/5 JSON+SARIF findings), and fn_underscore_blob.rs skip blind spot.",
      ep14_title: "ap v2.117.0 Demo: 96.8ms Self-Bench, search --related, Batch DAG & BLAKE3 Chain",
      ep14_desc: "Real-binary ap v2.117.0 demo: 96.8 ms ap doctor --bench (7.5x builtin vs. shell spawn, 98.4% sieve cut), search --related (229 B in 119.1 ms), 74.3 ms batch DAG, and 44.1 ms BLAKE3 chain-verify.",
      ep_all_title: "Full 13-Episode 1080p Demo Playlist",
      ep_all_desc: "Watch all 13 public episodes in order covering ap v2.117.0 96.8ms self-bench & search --related, ap v2.115.0 -97.3% context cut & poison heuristics, fail-closed x402/Solana/ap CI gates, EU CRA evidence packs, PQC CBOM & MCP rules, SARIF/Action, and 8-agent usage audits.",
      ep_all_cta: "Open YouTube Playlist ->",
      demo_watch: "Watch on YouTube ->",
      kit_kicker: "Free MIT Companion Bundle",
      kit_title: "Deterministic Multi-Agent Harness Lite Kit",
      kit_desc:
        "Open-source recipes and validation schemas designed to save the first two days of wiring reliable coding-agent workflows around ap.",
      kit_1_title: "FTS5 Sieve Recipes",
      kit_1_desc: "Digest patterns for noisy CI logs, JSONL streams, and CSV tables with verifiable before/after token counts.",
      kit_2_title: "Task-DAG JSON Schema + Validator",
      kit_2_desc: "Disjoint-scope task dependency schema plus example refactor, test-fix, and doc-sync DAG definitions.",
      kit_3_title: "Hashline & File-Lease Templates",
      kit_3_desc: "Drop-in patterns for content-hashed line anchors (L:HH|...) and cooperative TTL leases across parallel agents.",
      kit_4_title: "Reproducible ap bench Guide",
      kit_4_desc: "Self-contained instructions to measure speedup and token delta locally, including negative controls.",
      kit_5_title: "Zero-Install Offline Token-Waste Auditor (Python 3 Stdlib)",
      kit_5_desc: "Run in under 0.1s with zero dependencies and no ap binary required: audits raw CI logs, JSONL streams, and a 70 B negative control with --json output and 24/24 CI-verified unit tests.",
      kit_cta: "Download Lite Kit v1.1.0 (MIT) ->",
      footer_support_title: "Support Open-Source Tooling",
      footer_support_desc:
        "xgbtxy/ap is MIT-licensed and free forever. If it saved your team time or tokens, live USDC / USDT (BNB Smart Chain · BEP20) coffee support is available here—starring the repo helps just as much.",
      footer_support_cta: "Support · USDC / USDT (BEP20) ->",
      footer_consult_title: "Small Contract Work & Tooling Reviews",
      footer_consult_desc:
        "Open to small contract work on deterministic agent tooling & Rust CLI harnesses — open a GitHub Issue or DM on X.",
      footer_meta: "MIT Licensed · Zero trackers · Zero external CDNs · Pure static HTML/CSS/JS",
      tip_kicker: "Optional Open-Source Support · Live",
      tip_title: "Support xgbtxy/ap — USDC / USDT (BEP20)",
      tip_voice:
        "These tools are MIT and always free. If they saved you tokens or hours, a coffee via USDC/USDT (BEP20) is appreciated — a GitHub star or opening an issue makes my day just as much, hhh.",
      tip_warn_title: "Send on BNB Smart Chain (BEP20) ONLY. Do not send via other networks.",
      tip_warn_desc:
        "Confirm both asset (USDC or USDT) and network (BNB Smart Chain / BEP20) in your wallet before sending. Transfers sent via other networks cannot be recovered.",
      tip_bep20_title: "Live — BNB Smart Chain (BEP20)",
      tip_bep20_note: "Supported assets: USDC / USDT on BNB Smart Chain (BEP20) only.",
      tip_badge_live: "LIVE · VERIFIED",
      tip_addr_label: "Deposit Address (BNB Smart Chain / BEP20)",
      tip_bep20_check: "42 chars · Verify 0xdd81...e6c9 before sending",
      tip_bep20_memo: "No memo / tag required",
      tip_alt_title: "No-Cost Ways to Help & Consulting",
      tip_alt_desc:
        "Star github.com/xgbtxy/ap, share a real ap bench result from your codebase, or open an issue with an edge case. Open to small contract work on deterministic agent tooling & Rust CLI harnesses — open a GitHub Issue or DM on X.",
      tip_back: "<- Back to Yan's Overview & Estimator",
      essays_archive_kicker: "Engineering Notes & Benchmarks",
      essays_archive_title: "Essays by Yan Chen (xgbtxy)",
      essays_archive_desc:
        "Static, zero-tracker technical notes grounded in public repositories, reproducible benchmarks, and verified upstream patches.",
      article_bc_home: "Overview",
      article_bc_essays: "Essays",
      article_lang_note:
        "Canonical English edition · Toggle 中文 above for a concise Chinese executive summary and localized navigation. Every command and benchmark table below is reproducible locally on public repos.",
      article2_lang_note:
        "Canonical English edition · Toggle 中文 above for a concise Chinese executive summary and localized navigation. Every repository, pull request, and IETF erratum cited below is publicly verifiable.",
      article3_lang_note:
        "Canonical English edition · Toggle 中文 above for a concise Chinese executive summary and localized navigation. Every benchmark, CI run (47465666416), and source path cited below is publicly verifiable.",
      article_footer_title: "Explore the Open-Source Artifacts",
      article_footer_desc:
        "Try the interactive token estimator and ap sieve log-compression playground on the home hub, inspect the MIT binaries, or support ongoing maintenance.",
      article_back_home: "<- Overview & Playgrounds",
      article_support_cta: "Support / Tip ->",
      toast_copied: "Copied to clipboard"
    },
    zh: {
      nav_x402: "x402 商店",
      nav_ap_product: "ap 产品页",
      nav_privacy: "隐私政策",
      nav_terms: "条款与退款",
      store_kicker: "在线 x402 v2 付费 MCP 商店 · $0 免费试跑 -> $0.01–$0.02 USDC",
      store_title: "即插即用付费 MCP 端点与无浏览器 Actor 商店",
      store_desc: "无需注册、无需 API Key。先用 ?sample=true 或免费路径（/scan、/api/catalog）零成本验证结构，再直连 /mcp 或按次支付 Base / Solana USDC。",
      store_workers_title: "1. 在线生产端点与公开 Apify Store Actor",
      store_mcp_title: "2. 一键接入 Claude / Cursor (Streamable HTTP /mcp)",
      store_curl_title: "3. 10 秒免费 curl 实测 ($0)",
      store_cta_guide: "60 秒接入与实战教程 ->",
      nav_ecosystem: "开源矩阵",
      eco_kicker: "MIT 开源项目全家桶 · 26 仓全量索引",
      eco_title: "开源工具与 MCP 生态矩阵",
      eco_desc: "按类别筛选核心零依赖 MIT 开源项目：纯 Rust 编程代理工具链、Cloudflare x402 v2 付费 MCP、AI 成本安全守卫与无私钥链上风控。",
      eco_all_repos: "查看全部 26 个公仓 ->",
      eco_cat_all: "全部 (12)",
      eco_cat_rust: "Rust 与 MCP (3)",
      eco_cat_x402: "Cloudflare x402 (3)",
      eco_cat_safety: "AI 安全与成本 (3)",
      eco_cat_defi: "DeFi 与链上守卫 (3)",
      nav_quickstart: "一键安装",
      qs_kicker: "30 秒上手 · ap v2.117.0",
      qs_title: "一键安装、EU CRA 证据包 / 后量子 CBOM 扫描与精简 MCP 档位",
      qs_desc: "支持 Homebrew Tap、Scoop Bucket、多架构 Docker OCI、antigravity-sdk 与 17.7 KiB VS Code/Cursor VSIX 插件；支持离线 EU CRA --cra-pack 证据包 + 10 语言 CycloneDX 1.6 后量子 CBOM + 28 条 CWE/MCP/自主代理/反投毒护栏 + 离线 SOC 2/CISA/OWASP MCP 合规证据报告 + 8/8 代理用量账本，以及最高缩减 96.0% 的 MCP 档位。",
      qs_read_essay: "查看 v2.117.0 正式发版 ->",
      qs_install_title: "1. 一行安装或接入 MCP",
      qs_profile_title: "2. 切换失败关闭 MCP 档位（v2.117.0 实测）",
      qs_copy: "复制",
      qs_stat_bytes: "Schema 字节",
      qs_stat_save: "相比全量 (36,887 B)",
      qs_stat_tok: "估算前缀 Token",
      nav_estimator: "Token 估算器",
      nav_sieve: "日志压缩体验",
      nav_essays: "工程笔记",
      nav_record: "公开履历",
      nav_demos: "视频演示",
      nav_kit: "开源套件",
      nav_tip: "请喝咖啡 / 打赏",
      nav_home: "主页",
      hero_status: "MIT · 纯 Rust · ap v2.117.0 (2,132 下载 · 101 版本 · 64 MB 缓存 + BLAKE3 EU CRA + Batch DAG + 28 规则 + VSIX) · 14 官方 MCP · 139 上游 PR/IETF 实证 (27 ASF) · 53 Lean 4 定理 · 13 期演示 · 40 篇长文",
      hero_title: "阿言 / Yan Chen (xgbtxy)",
      hero_sub:
        "独立 Rust 与 AI 编程工具开发者，专注于确定性代理底层原语（xgbtxy/ap）、主流开源社区上游修复与 IETF 互联网标准勘误。",
      hero_quote:
        "“我觉得技术没有壁垒，如今我们在最好的时代，可以轻而易举地获取很多有价值的信息，让我们在合适的时间做到合适的事情，hhh”",
      hero_pill_essay: "精选工程长文",
      proof_1_label: "xgbtxy/ap · 2,132 累计下载 (101 版本) · 64 MB 缓存 + BLAKE3 EU CRA + 28 规则 + winget#498893",
      proof_2_label: "121 主干合并跨 72 仓（含 lz4#2259、echo#3250、fastmcp#7101、otel-spec#5429、otel-genai#746、mcp-go#1454 与 27 ASF）+ 18 IETF 勘误",
      proof_3_label: "14 官方 MCP Registry · 5 在线 x402 Worker · 2 公开 Apify Store Actor",
      proof_4_label: "深度工程长文 · 13 期 1080p 纯净演示（含 Ep 14 与 Ep 13）",
      est_kicker: "交互式基准估算器",
      est_title: "ap 上下文浪费与 Token 节省估算器",
      est_desc:
        "按你的日常代理调用频率，估算 AST 符号级读取、SQLite FTS5 日志压缩与 Hashline 锚点编辑每月可省下的输入 Token。",
      est_controls_title: "工作负载参数",
      preset_light_name: "轻度重构",
      preset_balanced_name: "日常混合开发",
      preset_heavy_name: "重度 CI 日志",
      lbl_turns: "每日 Agent 轮次",
      lbl_context: "单轮平均读取上下文 / 日志",
      lbl_price: "模型输入单价（每百万 Token）",
      est_output_title: "月度预估收益（按 30 天计）",
      kpi_tokens_lbl: "预估每月节省 Token",
      kpi_cost_lbl: "预估每月节省费用",
      kpi_speed_lbl: "预估端到端提速区间",
      kpi_speed_sub: "v2.94.0 实测范围",
      bar_baseline_lbl: "月度原始输入量",
      bar_saved_lbl: "预估压缩比例",
      est_disclaimer:
        "实测声明：以上估算基于 xgbtxy/ap v2.94.0 在 101,108 条工具调用轨迹上的实测区间（Token 浪费降低 36.7%–83.3%，端到端提速 1.52x–2.36x）。真实收益取决于仓库体量与任务结构，建议本地运行 ap bench（含负对照样本）验证你自己的代码库。",
      code_qs_title: "ap v2.117.0 快速上手（直连 CLI · 零 MCP Schema 开销）",
      btn_copy: "复制",
      btn_copied: "已复制",
      btn_copy_addr: "复制地址",
      sieve_kicker: "交互式本地体验 · 100% 浏览器端计算",
      sieve_title: "在线体验 ap sieve 日志压缩",
      sieve_desc:
        "实测确定性日志压薄如何在完整保留报错帧、异常堆栈与竞态栈的前提下，折叠重复的编译与通过日志。100% 在本地浏览器计算，零网络上传。",
      sieve_in_title: "原始终端 / CI 日志输入",
      sieve_preset_cargo: "Cargo 测试失败",
      sieve_preset_cargo_meta: "Rust · 2 处断言失败",
      sieve_preset_pytest: "Pytest 异常洪流",
      sieve_preset_pytest_meta: "Python · 2 处异常回溯",
      sieve_preset_go: "Go 竞态 + 构建日志",
      sieve_preset_go_meta: "Go · DATA RACE 竞态",
      sieve_input_lbl: "编辑示例或直接粘贴任意原始日志：",
      sieve_placeholder: "在此粘贴任意 cargo test、pytest、go test 或 CI 日志...",
      sieve_reset: "重置示例",
      sieve_out_title: "确定性压缩摘要预览",
      sieve_kpi_raw: "原始体积 / 预估 Token",
      sieve_kpi_digest: "压薄摘要 / 预估 Token",
      sieve_kpi_saved: "上下文节省比例",
      sieve_bar_retained: "摘要保留占比",
      sieve_bar_saved: "噪声已折入 FTS5",
      sieve_digest_title: "压薄后摘要输出（原文全量索引至 FTS5）",
      sieve_cli_title: "使用 ap v2.117.0 本地运行",
      essays_kicker: "深度工程笔记",
      essays_title: "精选工程长文",
      essays_desc:
        "关于确定性编程代理底座、零误报开源上游验证、IETF 标准勘误与诚实负对照实验的深度复盘。",
      essay3_title:
        "微软 FreeHand（arXiv:2612.02442）做对了哪些极简 Harness 原则——以及原生 Windows 为何仍需要确定性底层原语",
      essay3_sub:
        "深度对比 microsoft/FreeHand 的单 bash、零 MCP Schema 税极简外环，与 xgbtxy/ap v2.94.0 纯 Rust 原生 Windows 底座（ap-winjob 进程树、SQLite FTS5 压薄/召回与 Hashline 锚点编辑），附小模型负对照与组合建议。",
      essay3_hl_1: "FreeHand 在 5 大基准平均领先（成本 -49%）",
      essay3_hl_2: "Win32 作业对象确定性清理子进程树",
      essay3_hl_3: "FTS5 日志压薄实测（32.3 KB -> 1.3 KB）",
      essay3_hl_4: "个主线合并 PR + 全绿 CI 47465666416",
      essay3_short_link: "长文 #3：FreeHand 对比 ap",
      essay1_title:
        "别再过度编排 Agent “怎么想”——把底层工具做成确定性原语",
      essay1_sub:
        "审计 101,108 条编程代理工具调用轨迹、向主流开源社区合入 80 个上游 PR，并打造零依赖纯 Rust 底座（xgbtxy/ap + ap-harness-lite）后的工程复盘。",
      essay2_title:
        "80 个主流开源合并 PR 与 3 条 IETF Verified 勘误：零误报本地检查如何赢得维护者信任",
      essay2_sub:
        "复盘如何在 Apache、CNCF、OCI、HTTP 与 AI SDK 仓库靠小而实的测试驱动补丁获得合并，分享发现 RFC 8995 §5.7 CDDL 未闭合花括号（EID 9352）的过程与提交前 4 条检查清单。",
      essay2_hl_1: "个合并 PR（Apache/CNCF/OCI/AI SDK）",
      essay2_hl_2: "条 IETF 官方勘误 · 0 挂起 · 0 驳回",
      essay2_hl_3: "条提交前本地零误报检查清单",
      essay2_hl_4: "附反向约束：何时不要提微 PR",
      essay1_short_link: "长文 #1：确定性工具底座",
      essay2_short_link: "长文 #2：80 PR 与 IETF 勘误",
      essay_hl_1: "条真实调用轨迹审计",
      essay_hl_2: "测试日志压薄（32.3 KB -> 1.3 KB）",
      essay_hl_3: "个主线合并 PR + 3 条 IETF 勘误",
      essay_hl_4: "附诚实负对照：何时不该用 ap",
      essay_read_cta: "阅读全文 ->",
      essay_all_cta: "全部文章 ->",
      essay_rss_cta: "RSS 订阅 (feed.xml)",
      rec_kicker: "可核验公开记录",
      rec_title: "公开工程履历",
      rec_desc:
        "以下每项记录均对应公开代码仓库、主线合并 PR 或权威标准组织官方条目。",
      flagship_desc:
        "纯 Rust 单二进制工具箱，集成 7 个核心 crate（atlas、splice、probe、sieve、guard、recall、baton）、8 套内置 Tree-sitter 语法解析器（C/C++20/Go/JS/Py/Rust/Solidity/TS）+ 原生 Vyper（.vy/.vyi）与 Move（.move）分析器、深度 4 跨过程 Solidity/Vyper CEI 追踪（C3 super 分发与类型化 using-for）、嵌入式 SQLite FTS5 压薄与共读关联记忆图、39 个 stdio MCP 工具、438 个 Rust 测试、5 平台 .mcpb + 多架构 GHCR OCI 双分发，并借 xgbtxy/.github 达成 100% 社区健康度。",
      x402_stack_desc:
        "5 个在线 Cloudflare Workers 无状态 Streamable HTTP MCP 服务：cf-x402-mcp v0.4.2（Base USDC，97/97 测试，已提交 PayAPI Market 审核）、coingecko-longtail-agent v0.5.1（Solana USDC，77/77 测试 + 线上 3/3，已接 CoinGecko Pro megafilter、/price-check 价差门禁、对倒取证、Blinks v2 与 gold-402#576 合并）、base-stock-sentinel-mcp v0.3.1（478 只 Base B20 美股，62/62 测试，AgentCore/Bazaar v2，已提交 PayAPI Market 审核、x402scan 与 gold-402#578 合并）、solana-perps-pred-sentinel v0.2.0（Solana L1 Anchor JLP/Drift 解码与杠杆风控，含 Base 次级轨，55/55 测试与 x402scan）与 solana-lp-backtester-mcp v0.1.0（Solana LP 仓位规划与 DEX 回测，59/59 测试、Glama MCP 与第 14 个官方 MCP Registry 服务），联动 2 个已公开上架 Apify Store 的常驻 Standby /mcp Actor、delphi-evidence-miner（50/3 市场、52/10 获评、0/10 罚分）与 14 个官方 MCP Registry 服务。",
      oag_desc:
        "面向开放 Agentic Web 工作流的护栏与确定性验证层，提供在线交互演示及主线集成 PR。",
      fcg_desc:
        "面向 Atlassian Forge 工作流的上下文预算与工作区护栏工具，具备确定性校验与全绿 CI。",
      c9_desc:
        "基于合成对局数据的确定性无畏征召（Fearless Draft）与宏观侦察引擎、MCP 服务（3 个工具）及浏览器交互工作台。",
      slo_desc:
        "零依赖 Node 20 静态 Solana 长尾池取证观测站（每 6 小时自动刷新）：153 个实时池、批量主网 RPC SPL/Token-2022 权限审计（111 铸币）、刷量检测与无边框 SVG 嵌入卡。",
      psc_desc:
        "零依赖自托管 12 模型 AI CostGuard：确定性 80/20 混合 LLM 路由、月度预算红线状态机、Streamable HTTP MCP（POST /mcp）与 Pi SoloHost 回环 x402 v2 容器。",
      bsco_desc:
        "零依赖 Node 20 Subtensor Finney 主网 L1 SCALE 解码器（310 行）、134 子网 dTAO AMM 滑点与运营方聚类审计、SN64 Chutes TEE 对比中心化 LLM 成本与 Streamable HTTP MCP。",
      oac_desc:
        "零依赖开放 Agentic 网站（OAW MVP 0.3、W3C WebMCP、NANDA、防重放 MessageChannel 桥接与 Streamable HTTP MCP），支持 Railway 一键云部署（railway.toml + Dockerfile），7/7 通过 check_partner.mjs，内置 12 模型 CostGuard 与 x402/Stripe 引擎。",
      bss_desc:
        "无状态 Cloudflare Workers MCP 服务（v0.3.1，5 个工具 + 免费 GET /api/catalog，62/62 Vitest，AgentCore/Bazaar v2，已提交 PayAPI Market 审核），分页覆盖 478 只 Coinbase Base B20 代币化美股：公司行为 multiplier != 1 漂移雷达（含 SNDKc 8x）、GeckoTerminal + DexScreener 回退、Base USDC x402 v2 结算及 KKT/TWAP 路由。",
      spps_desc:
        "无状态 Cloudflare Workers MCP 服务（6 个付费工具 + 免费目录，55/55 Vitest），直连 Solana 主网解码 Jupiter JLP 金库与 6 托管账户，内置开仓前杠杆风控守卫、Base 次级轨、Polymarket 盘口审计、Solana USDC x402 v2 结算及无签名 Memo v2 摘要。",
      dem_desc:
        "零私钥 Gensyn × Delphi 预测市场可验证证据挖掘代理（50/3 市场、52/10 获评、0/10 罚分、正收益 standing），内置原子级反双投锁、确定性 SHA-256 幂等键与一手权威信源探活校验。",
      aar_desc:
        "零依赖 Node 20 MCP 桌面包（17.1 KiB，4 个 stdio 工具，0 网络请求），提供 5 类 AI 代理行为归因、闭式线性 SHAP 取证与前缀级越权早期预警（io.github.xgbtxy/agent-attribution-radar）。",
      fam_desc:
        "零依赖 Node 20 HTTP 402 按次计费 LLM 网关与 MCP 包（20.7 KiB，4 个 stdio 工具），基于 Nervos Fiber P2P 通道实现恒定时间 SHA-256 HTLC 原像校验（CKB Shannons 与 USDI · io.github.xgbtxy/fiber-ai-meter）。",
      toag_desc:
        "免私钥 TON 签名前风险护栏（36.9 KiB，4 个 stdio 工具），覆盖 @ston-fi/omniston-sdk RFQ 报价审计、TON Jetton 权限检查与 STON.fi 恒定乘积池深度评估（io.github.xgbtxy/ton-omniston-ai-guard）。",
      spfg_desc:
        "免密钥 Solana 主网 L1 JLP 金库字节解码器（27.9 KiB，4 个 stdio 工具），支持 172 个永续合约资金费率/基差挤压评分及 Polymarket Gamma 跨市场事件背离预警（io.github.xgbtxy/solana-perps-funding-guard）。",
      chip_audit: "热缓存 ap audit（10.03s -> 416ms）",
      chip_recall: "万条规则 FTS5 召回（20.57ms -> 0.33ms）",
      chip_mut: "变异测试击杀率提升",
      chip_shield: "内容哈希锚点 + TTL 文件租约",
      sub_prs: "139 项上游开源合并与标准勘误实证跨 73 个组织（121 个主干合并跨 72 仓，含 lz4/lz4#2259、labstack/echo#3250、PrefectHQ/fastmcp#7101、open-telemetry/opentelemetry-specification#5429、open-telemetry/semantic-conventions-genai#746、mark3labs/mcp-go#1454、envoyproxy/envoy#49961、apache/opendal#9742、vektah/gqlparser#546 与 27 ASF / 11 OpenDAL + 18 条 IETF Verified 勘误）",
      recent_prs_label: "最新核验合并 · 2026-12-09 / 12-12",
      pr_lz4_2259_desc: "修复 lz4io 中 --list 的 contentSize 溢出与旧版进度除法边界",
      pr_echo_3250_desc: "在 StartTLS 中克隆 TLSConfig 而非直接修改调用方配置",
      pr_fastmcp_7101_desc: "修复 Draft 2020-12 组合关键字下的 OpenAPI 子 Schema 转换",
      pr_otel_genai_746_desc: "将 gen_ai.client.operation.duration 指标范围收敛至显式列出的操作集合",
      pr_otel_spec_5429_desc: "补齐 AnyValue 转换规范中 Boolean Values 到 AnyValue.bool_value 的映射定义",
      pr_mcp_go_1454_desc: "修复 SSE 事件字段空白处理并保留前导空 data 行",
      pr_envoy_49961_desc: "加固 thrift_proxy 解码器中的整数边界与 64 位偏移运算",
      pr_gqlparser_546_desc: "词法分析器拒绝后接 '.' 或 NameStart 字符的数字",
      pr_echo_3251_desc: "Sec-Fetch-Site 拒绝时正确调用 CSRFConfig.ErrorHandler",
      pr_opendal_9742_desc: "对齐 services/http 中条件 stat 与 read 语义至可移植契约",
      pr_opendal_9740_desc: "对齐 services/git 中 blob 与 LFS 读取范围语义至 BytesRange",
      pr_prefect_24103_desc: "修复 SSRF 防护 connect_tcp 超时抛出 httpcore.ConnectTimeout 而非 AssertionError",
      pr_opendal_9723_desc: "对齐 services/compfs 目录错误映射与 Windows 删除语义至 services/fs",
      pr_validator_1720_desc: "校验严格 BCP 47 语言标签中含多个唯一单字符扩展子标签的合规性",
      pr_iceberg_2803_desc: "修复 UpdateSchema.AddColumn 的必填列约束检查并支持 variant 类型",
      pr_prom_2271_desc: "遵循 RFC 9110 在 exp/api/remote 中处理 Content-Encoding 列表与 405 Allow 头",
      pr_gimli_941_desc: "修复 UnitIndex::find 对空槽位的行索引边界检查",
      pr_ojg_326_desc: "修复 gen.Parser 与分词器中的小数点校验逻辑",
      pr_otel_9691_desc: "修复 baggage.Parse 重复键覆盖时保留逗号字节计数",
      pr_gimli_1044_desc: "修复 Mach-O NodeIterator 接受合法空 exports trie 同时拦截截断根节点",
      pr_grpc_7774_desc: "校验 OpenAPI v3 components.security_schemes 键名符合规范模式",
      pr_spiffe_452_desc: "加固 SPIFFE URI 规范边界校验逻辑",
      pr_gimli_1039_desc: "修复 PE ImportThunkList 空终止符完整原始 thunk 值校验",
      pr_valkey_236_desc: "修复 om 结构体 Schema 解析时剥离 json 标签选项",
      pr_valkey_desc: "修复 valkeylock onInvalidations 前缀与槽位边界校验",
      pr_agentic_web_desc: "将 Open Agentic Guard 节点合入 agentic_websites.md",
      pr_oksvg_desc: "支持 SVG 路径数字中的大写 E 与显式 + 指数",
      pr_grpc_gateway_desc: "无 HTTP 操作的服务不再输出冗余 OpenAPIv3 标签",
      pr_opendal_desc: "修复 fs 服务根目录删除时保留已配置根目录",
      pr_black_desc: "支持冒号、分号与续行符后的延迟导入语法解析",
      pr_iceberg_desc: "修复 SanitizeExpression 中嵌套列路径保留问题",
      pr_cloudevents_desc: "对齐 protobuf 规范片段与 cloudevents.proto 定义",
      pr_otel_desc: "合并多条 tracestate 请求头并忽略纯 OWS 成员",
      pr_bbolt_desc: "CNCF 存储引擎溢出页损坏校验修复",
      pr_oci_desc: "OCI 容器运行时规范 Schema 修复",
      pr_a2a_desc: "A2A Python SDK 异步生成器清理修复",
      pr_fasthttp_desc: "无栈编解码写入逻辑修复",
      eco_apache_title: "Apache 基金会生态",
      eco_cncf_title: "CNCF、OCI 与云原生生态",
      eco_ai_title: "AI 运行时、Agent SDK 与数据引擎",
      eco_core_title: "基础运行时、HTTP、编解码与规范",
      sub_rfc: "18 条 IETF 官方 Verified 技术勘误（0 Rejected · 4 位领域主席）",
      rfc_1_note: "RFC 9983 §4.2 官方确认技术勘误。",
      rfc_2_note: "RFC 10041 §4.2.5 官方确认技术勘误。",
      rfc_3_note: "RFC 8995 §5.7 CDDL 规范勘误（OPS 领域主席 Verified）。",
      research_note:
        "公开标准评议与社区治理（2026-12-09）：已向 NIST SP 800-108 Rev. 2（Pre-Draft 征求意见）与 NIST SP 2400-102e2026（Initial Public Draft，DOI 10.6028/NIST.SP.2400-102e2026.ipd）正式提交公开技术评议，完成个人 Google CLA 签署，并提交 OpenSSF / LF Alpha-Omega Q1 2027 资助问询（在审）。另有多篇独立系统研究手稿处于同行评审在审阶段，公开学术身份见 ORCID 0009-0003-3963-6428。",
      demos_kicker: "YouTube · 1080p 纯净终端演示",
      demos_title: "13 期公开技术演示",
      demos_desc:
        "基于公开代码库录制的短时长终端实操视频，命令与输出均可本地复现。",
      ep1_title: "xgbtxy/ap 纯 Rust 代理原语总览",
      ep1_desc: "双语演示单二进制 AST 切片与 FTS5 日志压薄如何削减上下文浪费。",
      ep2_title: "RFC 8995 EID 9352 与主流开源主线合并实战",
      ep2_desc: "把零误报自动化校验习惯用在标准规范校对与主流开源 PR 提交流程。",
      ep3_title: "4 个确定性 Rust Harness 底层原语",
      ep3_desc: "为什么稳定的本地确定性原语比堆提示词的编排框架更耐跑。",
      ep4_title: "ap v2.93.0 提速与多代理文件租约盾",
      ep4_desc: "实测 24.1x 缓存 audit、62.3x recall 与并发代理防覆盖文件租约。",
      ep5_title: "4 种纯 Rust 多代理协作工程模式",
      ep5_desc: "ap baton claim、Hashline 行锚点与精简交接胶囊的真实终端轨迹。",
      ep6_title: "日志上下文直降 95.9%：ap sieve + MIT 轻量套件",
      ep6_desc: "597 行 Cargo 报错日志实测压缩（32,258 B -> 1,307 B）、14/14 DAG 校验与 1.2 KB 负对照。",
      ep8_title: "省下 78.8% MCP 上下文：分级工具集 + Git-Diff 安全面审计",
      ep8_desc: "实测 ap mcp --profile scoped (-78.8%) 与 deferred (-95.9%) 前缀哈希钉住，外加 ap atlas surface --diff-ref [GUARD_REGRESSION] 退化检测。",
      ep9_title: "零 Token 安全扫描与缓存诊断：ap v2.111.0 14 条 CWE、SARIF 与 8/8 账本",
      ep9_desc: "实测 ap v2.111.0 + cb6d38b：25.4 ms 14 条 CWE + SARIF 2.1.0、--diff-ref + --rulepack、SHA-256 Action、只读 Cursor state.vscdb 与 5 分钟缓存断崖审计。",
      ep10_title: "单二进制 Rust 后量子 CBOM 与 MCP 护栏实测：ap v2.112.0 + 17.7 KiB VSIX",
      ep10_desc: "实测 192 文件 rustls 仓库 2.87 秒产出 CycloneDX 1.6 后量子 CBOM（17 项资产/149 调用），5/5 MCP 护栏烟测、Workspace Trust 零依赖 VSIX 与 GitHub Action。",
      ep11_title: "单二进制 Rust 离线 EU CRA 证据包与自主代理防逃逸实测：ap v2.114.0",
      ep11_desc: "实测 141 文件仓库 9.134 秒输出 6 文件 CRA 证据包（95,140 B CycloneDX 1.6 SBOM+CBOM、第 14 条草稿与 SHA-256 清单）、4/4 自主代理护栏（共 25 规则）与 17.7 KiB VSIX。",
      ep12_title: "Fail-Closed 实测：x402 MCP + Solana L1 + TokenRadar + ap CI",
      ep12_desc: "1080p 终端实测：核验 HTTP 402 MCP 端点发现与审计、Solana L1 Jupiter JLP 链上字节解码、TokenRadar 80/20 混合路由与确定性 ap CI 安全门禁。",
      ep13_title: "ap v2.115.0 实测：-97.3% 定向输出压缩与防投毒启发式规则",
      ep13_desc: "实测 ap v2.115.0：376.6 ms（-97.3% / 37.5x）压缩 ap-harness-lite、8 文件（62,689 B）防投毒夹具 5/5 JSON+SARIF 命中，以及 fn_underscore_blob.rs 跳检盲区。",
      ep14_title: "ap v2.117.0 实测：96.8ms 自检基准、search --related、Batch DAG 与 BLAKE3 链",
      ep14_desc: "实测 ap v2.117.0：96.8 ms ap doctor --bench（内置原语比外部 Shell 快 7.5x，日志压缩 98.4%）、search --related（119.1 ms / 229 B）、74.3 ms 批处理 DAG 与 44.1 ms BLAKE3 链校验。",
      ep_all_title: "全部 13 期 1080p 演示合集播放列表",
      ep_all_desc: "按顺序观看全部 13 期公开实操演示，覆盖 ap v2.117.0 96.8ms 自检基准与 search --related、ap v2.115.0 -97.3% 压缩与防投毒规则、Fail-Closed x402/Solana/ap CI 门禁、离线 EU CRA 证据包、后量子 CBOM 与 MCP 护栏及 8 代理用量账本。",
      ep_all_cta: "打开 YouTube 合集列表 ->",
      demo_watch: "前往 YouTube 观看 ->",
      kit_kicker: "免费 MIT 配套模板",
      kit_title: "确定性多代理 Harness 轻量套件（Lite Kit）",
      kit_desc:
        "面向个人与小团队的开源配置模板与校验脚本，帮你省掉前两天搭代理工程底座的踩坑时间。",
      kit_1_title: "FTS5 日志压薄配方",
      kit_1_desc: "针对冗长 CI 测试日志、JSONL 流和 CSV 表格的摘要方案与前后 Token 对比。",
      kit_2_title: "Task-DAG JSON Schema 与校验器",
      kit_2_desc: "互不重叠文件域的任务依赖图 Schema，附重构、修测试与文档同步示例。",
      kit_3_title: "Hashline 与文件租约模板",
      kit_3_desc: "开箱即用的内容哈希行锚点（L:HH|...）与并行代理 TTL 租约配置。",
      kit_4_title: "可复现 ap bench 指南",
      kit_4_desc: "在公开仓库本地复现提速与 Token 节省数据，包含负对照测试说明。",
      kit_5_title: "零安装离线 Token 浪费审计器（Python 3 标准库）",
      kit_5_desc: "无需预装 ap、0.1 秒内完成运行：自动审计 CI 文本日志、JSONL 流与 70 B 负对照样本，输出 --json 与 24/24 CI 验证单测。",
      kit_cta: "下载 Lite Kit v1.1.0（MIT）->",
      footer_support_title: "支持开源工具维护",
      footer_support_desc:
        "xgbtxy/ap 采用 MIT 协议且一直免费。如果它刚好帮你省了时间或 Token，可通过下方 BNB Smart Chain (BEP20) 的 USDC / USDT 请喝咖啡；点个 Star 同样很开心。",
      footer_support_cta: "支持 · USDC / USDT (BEP20) ->",
      footer_consult_title: "小型工程外包与工具定制",
      footer_consult_desc:
        "承接确定性 Agent 工具链与 Rust CLI Harness 相关小型合作——欢迎在 GitHub 提 Issue 或在 X 私信联系。",
      footer_meta: "MIT 开源 · 零追踪脚本 · 零外部 CDN · 纯静态 HTML/CSS/JS",
      tip_kicker: "自愿开源支持 · 已上线",
      tip_title: "支持 xgbtxy/ap — USDC / USDT (BEP20)",
      tip_voice:
        "这些工具全部采用 MIT 协议且一直免费。如果它刚好帮你省下了一些 Token 或时间，欢迎通过下方 BNB Smart Chain (BEP20) 的 USDC / USDT 请我喝杯咖啡；点个 GitHub Star 或在 Issue 里聊两句同样让我开心，hhh",
      tip_warn_title: "仅限通过 BNB Smart Chain (BEP20) 网络转入。请勿使用其他网络。",
      tip_warn_desc:
        "转账前请务必核对币种（USDC 或 USDT）与网络（BNB Smart Chain / BEP20）。通过其他网络转入将导致资产永久丢失且无法找回。",
      tip_bep20_title: "已上线 — BNB Smart Chain (BEP20)",
      tip_bep20_note: "仅支持 BNB Smart Chain (BEP20) 网络上的 USDC / USDT。",
      tip_badge_live: "已上线 · 已核验",
      tip_addr_label: "收款地址（BNB Smart Chain / BEP20）",
      tip_bep20_check: "共 42 位 · 转账前请核对首尾 0xdd81...e6c9",
      tip_bep20_memo: "无需填写 Memo / Tag",
      tip_alt_title: "零成本支持方式与技术合作",
      tip_alt_desc:
        "给 github.com/xgbtxy/ap 点个 Star、分享你的本地 ap bench 实测结果或提一个边界 Case Issue 都是莫大鼓励。同时开放确定性 Agent 工具与 Rust CLI Harness 小型合作——欢迎提 GitHub Issue 或 X 私信。",
      tip_back: "<- 返回阿言主页与 Token 估算器",
      essays_archive_kicker: "工程笔记与基准复盘",
      essays_archive_title: "阿言（xgbtxy）工程文章归档",
      essays_archive_desc:
        "纯静态零追踪技术长文，所有数据与链接均对应公开仓库、可复现基准与上游合并记录。",
      article_bc_home: "主页",
      article_bc_essays: "工程笔记",
      article_lang_note:
        "中文导读（正文为英文原版）：审计 101,108 条编程代理调用轨迹并合入 80 个主流开源 PR 后发现，过度编排模型“怎么想”往往适得其反；把 AST 行哈希锚点（ap splice）、SQLite FTS5 日志压薄（ap sieve）、BM25 微规则召回（ap recall）与 TTL 文件租约（ap baton）沉淀成零依赖纯 Rust 底座，才带来可复现的 36.7%–83.3% 上下文降本。文末附诚实负对照（何时不该用 ap）。",
      article2_lang_note:
        "中文导读（正文为英文原版）：主流开源维护者每天都在关闭大量低信噪比、未经测试的 PR。坚持“先用确定性本地检查证明缺陷、只改单一根因、补齐失败复现单测”的零误报习惯，已在 Apache、CNCF、OCI、HTTP 与 AI SDK 等社区合入 80 个主线 PR，并凭借自动化 CDDL 语法校验发现 RFC 8995 §5.7 未闭合花括号（EID 9352），累计获得 3 条 IETF 官方 Verified 勘误（0 挂起、0 驳回）。文末附提交前 4 条检查清单及何时不该提微 PR 的边界建议。",
      article3_lang_note:
        "中文导读（正文为英文原版）：微软研究院 FreeHand（arXiv:2612.02442）用约 200 词提示词 + 单一 bash 工具与按需加载 MCP，验证了去膨胀外环的价值；但它目前仍依赖 POSIX killpg 与 fcntl，原生 Windows 尚处于 coming soon。本文对比拆解 FreeHand 与纯 Rust 原生 Windows 工具底座 xgbtxy/ap（v2.94.0，CI 47465666416 全绿）：ap-winjob（Win32 Job Objects 确定性杀进程树）、SQLite FTS5 预过滤 ap sieve（597 行 Cargo 日志压薄 95.9%）、0.33ms ap recall 召回与 ap splice --hashline 原子编辑，并附 Honest Negative Controls（何时不用 ap）与组合用法。",
      article_footer_title: "探索相关开源项目与工具",
      article_footer_desc:
        "返回主页体验交互式 Token 估算器与 ap sieve 日志压缩演练场，查看 MIT 预编译二进制，或通过支持页面请喝咖啡。",
      article_back_home: "<- 返回主页与演练场",
      article_support_cta: "支持 / 打赏 ->",
      toast_copied: "已复制到剪贴板"
    }
  };

  var state = {
    lang: "en",
    preset: "balanced",
    turns: 120,
    contextK: 18,
    price: 3.0,
    sievePreset: "cargo",
    sieveCustom: false
  };

  var toastTimer = null;

  function loadSavedLang() {
    try {
      var saved = window.localStorage.getItem("yan_site_lang");
      if (saved === "en" || saved === "zh") {
        return saved;
      }
    } catch (_) {
      /* ignore storage restrictions */
    }
    return "en";
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem("yan_site_lang", lang);
    } catch (_) {
      /* ignore storage restrictions */
    }
  }

  function utf8ByteLen(str) {
    if (typeof TextEncoder !== "undefined") {
      return new TextEncoder().encode(str).length;
    }
    return window.unescape(encodeURIComponent(str)).length;
  }

  function formatBytes(bytes) {
    if (bytes >= 1024 * 1024) {
      return (bytes / (1024 * 1024)).toFixed(2) + " MB";
    }
    if (bytes >= 1024) {
      return (bytes / 1024).toFixed(1) + " KB";
    }
    return bytes + " B";
  }

  function formatTokens(n) {
    if (n >= 1e9) {
      return (n / 1e9).toFixed(2) + "B";
    }
    if (n >= 1e6) {
      return (n / 1e6).toFixed(1) + "M";
    }
    if (n >= 1e3) {
      return Math.round(n / 1e3) + "K";
    }
    return String(Math.round(n));
  }

  function formatUsd(n) {
    return (
      "$" +
      n.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
    );
  }

  function showToast(msg) {
    var toast = document.getElementById("toast");
    if (!toast) {
      return;
    }
    toast.textContent = msg;
    toast.classList.add("visible");
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("visible");
    }, 2000);
  }

  function copyText(text, btn) {
    function onSuccess() {
      var dict = I18N[state.lang] || I18N.en;
      var origKey = btn.getAttribute("data-orig-i18n") || "btn_copy";
      btn.classList.add("copied");
      btn.textContent = dict.btn_copied;
      showToast(dict.toast_copied);
      window.setTimeout(function () {
        var cur = I18N[state.lang] || I18N.en;
        btn.classList.remove("copied");
        btn.textContent = cur[origKey] || cur.btn_copy;
      }, 1800);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(function () {
        fallbackCopy(text, onSuccess);
      });
    } else {
      fallbackCopy(text, onSuccess);
    }
  }

  function fallbackCopy(text, onSuccess) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      onSuccess();
    } catch (_) {
      showToast(text);
    }
    document.body.removeChild(ta);
  }

  /* Deterministic client-side ap sieve simulator */
  var ERR_RE =
    /\b(FAILED|FAIL|ERROR|AssertionError|TypeError|ValueError|RuntimeError|DATA RACE|panicked at|Traceback|Exception|exit status [1-9])\b|^\s*(E\s+|error(\[E\d+\])?:|--- FAIL:|assertion\b|left:|right:|expected\b|Previous read at|Write at)/i;
  var SUMMARY_RE =
    /^(test result:|===+ .* ===+|failures:|---- .* stdout ----|FAIL\t|FAIL$|short test summary|exit status|WARNING: DATA RACE)/i;
  var NOISE_RE =
    /^\s*(Compiling |Downloading |Checking |Finished `|Running unittests|test .+ \.\.\. ok$|.+ PASSED \[\s*\d+%\]$|=== RUN\s+|--- PASS:|ok\s+\t|go: downloading |platform |cachedir:|rootdir:|plugins:|collected \d+ items|# )/i;

  function sieveLogDeterministic(rawText) {
    var normalized = (rawText || "").replace(/\r\n/g, "\n");
    var lines = normalized.length ? normalized.split("\n") : [];
    var totalLines = lines.length;
    var rawBytes = utf8ByteLen(normalized);
    var rawTokens = rawBytes > 0 ? Math.ceil(rawBytes / 4) : 0;

    if (totalLines === 0) {
      return {
        rawBytes: 0,
        rawTokens: 0,
        rawLines: 0,
        digestBytes: 0,
        digestTokens: 0,
        digestLines: 0,
        signalCount: 0,
        savedPct: 0,
        isSmallNegativeControl: false,
        entries: []
      };
    }

    var keep = new Array(totalLines);
    var kinds = new Array(totalLines);
    var signalCount = 0;

    for (var i = 0; i < totalLines; i++) {
      keep[i] = false;
      kinds[i] = "ctx";
      var line = lines[i];
      if (!line.trim()) {
        continue;
      }
      if (ERR_RE.test(line)) {
        keep[i] = true;
        kinds[i] = "err";
        signalCount++;
        if (i + 1 < totalLines && lines[i + 1].trim() && !NOISE_RE.test(lines[i + 1])) {
          keep[i + 1] = true;
        }
        if (i + 2 < totalLines && /^\s+(at |\/workspace\/|crates\/|tests\/|harness\/|left:|right:|expected|\+)/.test(lines[i + 2])) {
          keep[i + 2] = true;
        }
      } else if (SUMMARY_RE.test(line)) {
        keep[i] = true;
        kinds[i] = /^FAIL|DATA RACE/i.test(line) ? "err" : "ctx";
      }
    }

    /* Always preserve at least a short head & tail anchor if a log has zero explicit failures */
    if (signalCount === 0) {
      for (var h = 0; h < Math.min(3, totalLines); h++) {
        if (lines[h].trim()) keep[h] = true;
      }
      for (var t = Math.max(0, totalLines - 3); t < totalLines; t++) {
        if (lines[t].trim()) keep[t] = true;
      }
    } else {
      for (var tail = Math.max(0, totalLines - 2); tail < totalLines; tail++) {
        if (lines[tail].trim() && !NOISE_RE.test(lines[tail])) {
          keep[tail] = true;
        }
      }
    }

    var entries = [];
    var idx = 0;
    while (idx < totalLines) {
      if (keep[idx]) {
        entries.push({ kind: kinds[idx], text: lines[idx] });
        idx++;
      } else {
        var start = idx;
        while (idx < totalLines && !keep[idx]) {
          idx++;
        }
        var skipped = idx - start;
        if (skipped >= 3) {
          entries.push({
            kind: "skip",
            text:
              "[... " +
              skipped +
              " lines collapsed & indexed in FTS5 -> ap sieve peek --lines " +
              (start + 1) +
              "-" +
              idx +
              " ...]"
          });
        } else {
          for (var s = start; s < idx; s++) {
            if (lines[s].trim() && !NOISE_RE.test(lines[s])) {
              entries.push({ kind: "ctx", text: lines[s] });
            }
          }
        }
      }
    }

    var digestText = entries
      .map(function (e) {
        return e.text;
      })
      .join("\n");
    var digestBytes = utf8ByteLen(digestText);
    var digestTokens = digestBytes > 0 ? Math.ceil(digestBytes / 4) : 0;
    var isSmall = rawBytes > 0 && rawBytes < 1200;
    var savedPct = rawBytes > 0 ? ((rawBytes - digestBytes) / rawBytes) * 100 : 0;

    return {
      rawBytes: rawBytes,
      rawTokens: rawTokens,
      rawLines: totalLines,
      digestBytes: digestBytes,
      digestTokens: digestTokens,
      digestLines: entries.length,
      signalCount: signalCount,
      savedPct: savedPct,
      isSmallNegativeControl: isSmall,
      entries: entries
    };
  }

  function updateSievePlayground() {
    var inputEl = document.getElementById("sieve-input");
    if (!inputEl) {
      return;
    }

    var res = sieveLogDeterministic(inputEl.value);
    var isZh = state.lang === "zh";

    var inMeta = document.getElementById("sieve-input-meta");
    var sigMeta = document.getElementById("sieve-signal-meta");
    var rawBytesEl = document.getElementById("sieve-raw-bytes");
    var rawTokensEl = document.getElementById("sieve-raw-tokens");
    var digBytesEl = document.getElementById("sieve-digest-bytes");
    var digTokensEl = document.getElementById("sieve-digest-tokens");
    var savedPctEl = document.getElementById("sieve-saved-pct");
    var savedLinesEl = document.getElementById("sieve-saved-lines");
    var barRetVal = document.getElementById("sieve-bar-retained-val");
    var barSavVal = document.getElementById("sieve-bar-saved-val");
    var barRetEl = document.getElementById("sieve-bar-retained");
    var barSavEl = document.getElementById("sieve-bar-saved");
    var negNotice = document.getElementById("sieve-neg-notice");
    var digestOut = document.getElementById("sieve-digest-output");
    var cliOut = document.getElementById("sieve-cli-code");

    if (inMeta) {
      inMeta.textContent = isZh
        ? res.rawLines + " 行 · " + formatBytes(res.rawBytes) + "（约 " + res.rawTokens.toLocaleString("en-US") + " tokens）"
        : res.rawLines + " lines · " + formatBytes(res.rawBytes) + " (~" + res.rawTokens.toLocaleString("en-US") + " tokens)";
    }
    if (sigMeta) {
      sigMeta.textContent = isZh
        ? "已保留 " + res.signalCount + " 条错误 / 断言信号行"
        : res.signalCount + " failure/signal lines preserved";
    }
    if (rawBytesEl) rawBytesEl.textContent = formatBytes(res.rawBytes);
    if (rawTokensEl) {
      rawTokensEl.textContent = (isZh ? "约 " : "~") + res.rawTokens.toLocaleString("en-US") + " tokens";
    }
    if (digBytesEl) digBytesEl.textContent = formatBytes(res.digestBytes);
    if (digTokensEl) {
      digTokensEl.textContent = (isZh ? "约 " : "~") + res.digestTokens.toLocaleString("en-US") + " tokens";
    }

    var clampedSaved = Math.max(0, Math.min(100, res.savedPct));
    var retainedPct = Math.max(0, 100 - clampedSaved);

    if (savedPctEl) {
      savedPctEl.textContent =
        res.rawBytes === 0
          ? "0.0%"
          : (res.savedPct >= 0 ? "-" : "+") + Math.abs(res.savedPct).toFixed(1) + "%";
    }
    if (savedLinesEl) {
      savedLinesEl.textContent =
        res.rawLines + " -> " + res.digestLines + (isZh ? " 行" : " lines");
    }
    if (barRetVal) barRetVal.textContent = retainedPct.toFixed(1) + "%";
    if (barSavVal) barSavVal.textContent = clampedSaved.toFixed(1) + "%";
    if (barRetEl) barRetEl.style.width = retainedPct.toFixed(1) + "%";
    if (barSavEl) barSavEl.style.width = clampedSaved.toFixed(1) + "%";

    if (negNotice) {
      if (res.isSmallNegativeControl) {
        negNotice.hidden = false;
        negNotice.textContent = isZh
          ? "诚实负对照提示：当前日志小于 1.2 KB。对于短小命令输出，ap 建议直接运行原命令或使用 ap exec --raw，避免额外封装开销。"
          : "Honest negative control: input is under 1.2 KB. For tiny command outputs, run the command raw or pass ap exec --raw—wrapper metadata outweighs compression.";
      } else {
        negNotice.hidden = true;
      }
    }

    if (digestOut) {
      while (digestOut.firstChild) {
        digestOut.removeChild(digestOut.firstChild);
      }
      if (res.entries.length === 0) {
        var emptySpan = document.createElement("span");
        emptySpan.className = "sieve-line sieve-line-skip";
        emptySpan.textContent = isZh
          ? "(粘贴原始日志后实时生成压缩摘要)"
          : "(Paste raw log text on the left to preview deterministic sieving)";
        digestOut.appendChild(emptySpan);
      } else {
        for (var i = 0; i < res.entries.length; i++) {
          var entry = res.entries[i];
          var lineEl = document.createElement("span");
          lineEl.className =
            "sieve-line " +
            (entry.kind === "err"
              ? "sieve-line-err"
              : entry.kind === "skip"
              ? "sieve-line-skip"
              : "sieve-line-ctx");
          lineEl.textContent = entry.text + (i < res.entries.length - 1 ? "\n" : "");
          digestOut.appendChild(lineEl);
        }
      }
    }

    if (cliOut) {
      var cmd = state.sieveCustom
        ? "<your-command>"
        : (SIEVE_PRESETS[state.sievePreset] || SIEVE_PRESETS.cargo).cmd;
      while (cliOut.firstChild) {
        cliOut.removeChild(cliOut.firstChild);
      }
      var cmdSpan = document.createElement("span");
      cmdSpan.className = "c-cmd";
      cmdSpan.textContent = "ap sieve run";
      cliOut.appendChild(cmdSpan);
      cliOut.appendChild(document.createTextNode(" -- " + cmd + "\n"));
      var commentSpan = document.createElement("span");
      commentSpan.className = "c-comment";
      commentSpan.textContent = isZh
        ? "# 原文 100% 存入 SQLite FTS5，按需无损反查："
        : "# Verbatim output stays indexed in SQLite FTS5 for lossless drill-down:";
      cliOut.appendChild(commentSpan);
      cliOut.appendChild(document.createTextNode("\n"));
      var searchSpan = document.createElement("span");
      searchSpan.className = "c-cmd";
      searchSpan.textContent = "ap sieve search";
      cliOut.appendChild(searchSpan);
      cliOut.appendChild(document.createTextNode(" \"FAILED\"   # or: ap sieve peek --lines 1-40"));
    }
  }

  function loadSievePreset(key) {
    var preset = SIEVE_PRESETS[key];
    var inputEl = document.getElementById("sieve-input");
    if (!preset || !inputEl) {
      return;
    }
    state.sievePreset = key;
    state.sieveCustom = false;
    inputEl.value = preset.log;
    var btns = document.querySelectorAll(".sieve-preset-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute(
        "aria-pressed",
        btns[i].getAttribute("data-sieve-preset") === key ? "true" : "false"
      );
    }
    updateSievePlayground();
  }

  function updateEstimator() {
    var turnsEl = document.getElementById("turns-slider");
    if (!turnsEl) {
      return;
    }

    var preset = PRESETS[state.preset] || PRESETS.balanced;
    var monthlyBaseline = state.turns * state.contextK * 1000 * 30;
    var monthlySaved = monthlyBaseline * (preset.reduction / 100);
    var monthlyCostSaved = (monthlySaved / 1e6) * state.price;
    var retainedPct = Math.max(0, 100 - preset.reduction);

    var turnsVal = document.getElementById("turns-value");
    var contextVal = document.getElementById("context-value");
    var priceVal = document.getElementById("price-value");
    var outTokens = document.getElementById("out-tokens");
    var outTokensSub = document.getElementById("out-tokens-sub");
    var outCost = document.getElementById("out-cost");
    var outCostSub = document.getElementById("out-cost-sub");
    var outSpeed = document.getElementById("out-speed");
    var barBaseline = document.getElementById("bar-baseline-val");
    var barSaved = document.getElementById("bar-saved-val");
    var barRetainedEl = document.getElementById("bar-retained");
    var barSavedEl = document.getElementById("bar-saved");
    var formulaEl = document.getElementById("formula-readout");

    if (turnsVal) turnsVal.textContent = state.turns + (state.lang === "zh" ? " 轮/天" : " turns/day");
    if (contextVal) contextVal.textContent = state.contextK + "K tokens";
    if (priceVal) priceVal.textContent = "$" + state.price.toFixed(2) + " / 1M";

    if (outTokens) outTokens.textContent = formatTokens(monthlySaved);
    if (outTokensSub) {
      outTokensSub.textContent =
        "-" + preset.reduction.toFixed(1) + "% (" + (state.lang === "zh" ? preset.zh : preset.en) + ")";
    }
    if (outCost) outCost.textContent = formatUsd(monthlyCostSaved);
    if (outCostSub) {
      var annual = monthlyCostSaved * 12;
      outCostSub.textContent =
        (state.lang === "zh" ? "约 " : "~") +
        formatUsd(annual) +
        (state.lang === "zh" ? " / 年" : " / yr");
    }
    if (outSpeed) {
      outSpeed.textContent = "1.52x–2.36x";
    }
    var outSpeedEst = document.getElementById("out-speed-est");
    if (outSpeedEst) {
      outSpeedEst.textContent =
        (state.lang === "zh" ? "当前档位参考 ~" : "Selected profile ~") +
        preset.speedup.toFixed(2) +
        "x";
    }

    if (barBaseline) barBaseline.textContent = formatTokens(monthlyBaseline);
    if (barSaved) barSaved.textContent = preset.reduction.toFixed(1) + "%";
    if (barRetainedEl) barRetainedEl.style.width = retainedPct.toFixed(1) + "%";
    if (barSavedEl) barSavedEl.style.width = preset.reduction.toFixed(1) + "%";

    if (formulaEl) {
      formulaEl.textContent =
        state.turns +
        " x " +
        state.contextK +
        "K x 30d = " +
        formatTokens(monthlyBaseline) +
        " baseline -> " +
        preset.reduction.toFixed(1) +
        "% = " +
        formatTokens(monthlySaved) +
        " saved @ $" +
        state.price.toFixed(2) +
        "/1M";
    }
  }

  function applyLang(lang) {
    state.lang = lang === "zh" ? "zh" : "en";
    saveLang(state.lang);
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";

    var dict = I18N[state.lang] || I18N.en;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        nodes[i].textContent = dict[key];
      }
    }

    var phNodes = document.querySelectorAll("[data-i18n-placeholder]");
    for (var p = 0; p < phNodes.length; p++) {
      var phKey = phNodes[p].getAttribute("data-i18n-placeholder");
      if (phKey && Object.prototype.hasOwnProperty.call(dict, phKey)) {
        phNodes[p].setAttribute("placeholder", dict[phKey]);
      }
    }

    var langBtns = document.querySelectorAll(".lang-btn");
    for (var j = 0; j < langBtns.length; j++) {
      var bLang = langBtns[j].getAttribute("data-lang");
      langBtns[j].setAttribute("aria-pressed", bLang === state.lang ? "true" : "false");
    }

    updateEstimator();
    updateSievePlayground();
    updateQuickstart();
    updateEcosystem();
  }


  var QS_INSTALLS = {
    brew: {
      cmd: "brew install xgbtxy/ap/ap",
      en: "macOS (ARM64/Intel) & Linux (ARM64/x86_64 musl) pinned to v2.117.0 SHA256SUMS. Verify with ap --version or ap doctor --bench",
      zh: "支持 macOS（ARM64/Intel）与 Linux（ARM64/x86_64 musl），SHA256 严格钉住 v2.117.0。安装后运行 ap --version 或 ap doctor --bench 验证。"
    },
    scoop: {
      cmd: "scoop bucket add ap https://github.com/xgbtxy/ap\nscoop install ap",
      en: "Windows x64 native binary via root bucket/ap.json with GitHub Releases autoupdate.",
      zh: "Windows x64 原生单文件，直连仓库根目录 bucket/ap.json，支持 Scoop 自动追踪 GitHub Releases 更新。"
    },
    docker: {
      cmd: "docker run --rm -i ghcr.io/xgbtxy/ap:2.117.0 mcp --profile scoped",
      en: "Multi-arch OCI image (linux/amd64 + linux/arm64) running the 6-tool scoped stdio MCP server.",
      zh: "多架构 OCI 镜像（linux/amd64 + linux/arm64），直接启动 6 工具 scoped 精简模式 stdio MCP 服务。"
    },
    mcpjson: {
      cmd: "{\n  \"mcpServers\": {\n    \"ap\": {\n      \"command\": \"ap\",\n      \"args\": [\"mcp\", \"--profile\", \"scoped\"]\n    }\n  }\n}",
      en: "Drop into Claude Code, Cursor, Codex, or Gemini CLI MCP config. Swap --profile scoped to --profile audit for read-only reviews.",
      zh: "直接贴入 Claude Code / Cursor / Codex / Gemini CLI 的 MCP 配置；只读审计把 scoped 换成 audit 即可。"
    }
  };

  var QS_PROFILES = {
    scoped: {
      bytes: "7,974 B", save: "-78.4%", tok: "~1,994 tok", pct: 21.6,
      sha: "e79d441c333bae67…", cmd: "ap mcp --profile scoped",
      tools: ["ap_orient", "ap_search", "ap_read", "ap_edit", "ap_exec", "ap_verify"],
      en: "Bounded implementation workers: direct navigation, edit, exec, and verify with fail-closed tools/call enforcement.",
      zh: "日常编码主力档（6 工具）：直接覆盖定位、检索、符号读取、编辑、执行与校验，tools/call 严格按白名单拦截。"
    },
    audit: {
      bytes: "7,875 B", save: "-78.7%", tok: "~1,969 tok", pct: 21.3,
      sha: "d2185dcc5b271905…", cmd: "ap mcp --profile audit",
      tools: ["ap_orient", "ap_search", "ap_read", "ap_trace", "ap_audit", "ap_sieve"],
      en: "Source-read-only security/code review: mutating tools (ap_edit, ap_exec, ap_rename, ap_undo) are rejected at dispatch.",
      zh: "只读安全审计档（6 工具）：代码修改与命令执行类工具（ap_edit/ap_exec/ap_rename/ap_undo）在分发层失败关闭拦截。"
    },
    core: {
      bytes: "12,275 B", save: "-66.7%", tok: "~3,069 tok", pct: 33.3,
      sha: "21f5def7a5aae2c8…", cmd: "ap mcp --profile core",
      tools: ["ap_read", "ap_search", "ap_orient", "ap_edit", "ap_smoke", "ap_verify", "ap_exec", "ap_sieve", "ap_run_batch", "ap_discover", "ap_call"],
      en: "General coding (incl. ap_run_batch) plus lazy ap_discover / ap_call escape hatch to reach all 39 tools on demand.",
      zh: "通用开发档（11 工具，含 ap_run_batch）：常用原语直调，配合 ap_discover / ap_call 按需懒加载其余全部 39 个工具。"
    },
    deferred: {
      bytes: "1,462 B", save: "-96.0%", tok: "~366 tok", pct: 4.0,
      sha: "1b73f778eb7fd6ff…", cmd: "ap mcp --profile deferred",
      tools: ["ap_discover", "ap_call"],
      en: "Smallest prefix footprint for thin meta-coordinators willing to pay one discovery round-trip before calling specialized tools.",
      zh: "极致省流档（2 工具，-96.0%）：适合轻量协调员，以多一次 ap_discover 往返换取极小首轮上下文开销。"
    },
    full: {
      bytes: "36,887 B", save: "baseline", tok: "~9,222 tok", pct: 100.0,
      sha: "f7c09a24fefbe682…", cmd: "ap mcp --profile full",
      tools: ["39 tools: AST", "Splice", "Sieve", "Batch DAG", "Audit", "Recall", "Baton", "CDP/HTTP/TLS/WS/UI"],
      en: "All 39 stdio MCP tools registered up front for interactive workstation, batch DAG, network, CDP, and Windows UI probing.",
      zh: "全量档（39 工具基线）：一次性暴露全部 AST、批处理 DAG、日志压缩、安全审计、记忆库及网络/CDP/UI 探测能力。"
    }
  };

  function updateQuickstart() {
    var instKey = state.qsInstall || "brew";
    var inst = QS_INSTALLS[instKey] || QS_INSTALLS.brew;
    var cmdEl = document.getElementById("qs-install-cmd");
    var noteEl = document.getElementById("qs-install-note");
    if (cmdEl) cmdEl.textContent = inst.cmd;
    if (noteEl) noteEl.textContent = state.lang === "zh" ? inst.zh : inst.en;

    var profKey = state.qsProfile || "scoped";
    var prof = QS_PROFILES[profKey] || QS_PROFILES.scoped;
    var bEl = document.getElementById("qs-prof-bytes");
    var sEl = document.getElementById("qs-prof-save");
    var tEl = document.getElementById("qs-prof-tok");
    var barEl = document.getElementById("qs-prof-bar");
    var shaEl = document.getElementById("qs-prof-sha");
    var pcmdEl = document.getElementById("qs-prof-cmd");
    var chipsEl = document.getElementById("qs-prof-tools");
    var descEl = document.getElementById("qs-prof-desc");
    if (bEl) bEl.textContent = prof.bytes;
    if (sEl) sEl.textContent = prof.save;
    if (tEl) tEl.textContent = prof.tok;
    if (barEl) barEl.style.width = prof.pct + "%";
    if (shaEl) shaEl.textContent = prof.sha;
    if (pcmdEl) pcmdEl.textContent = prof.cmd;
    if (descEl) descEl.textContent = state.lang === "zh" ? prof.zh : prof.en;
    if (chipsEl) {
      chipsEl.innerHTML = "";
      for (var i = 0; i < prof.tools.length; i++) {
        var sp = document.createElement("span");
        sp.className = "qs-chip";
        sp.textContent = prof.tools[i];
        chipsEl.appendChild(sp);
      }
    }
  }


  function updateEcosystem() {
    var cat = state.ecoCat || "all";
    var cards = document.querySelectorAll(".eco-card[data-eco-cats]");
    for (var i = 0; i < cards.length; i++) {
      var cats = (cards[i].getAttribute("data-eco-cats") || "").split(" ");
      var show = cat === "all" || cats.indexOf(cat) !== -1;
      if (show) cards[i].removeAttribute("hidden");
      else cards[i].setAttribute("hidden", "");
      var descEl = cards[i].querySelector(".eco-desc");
      if (descEl) {
        var txt = descEl.getAttribute(state.lang === "zh" ? "data-eco-zh" : "data-eco-en");
        if (txt) descEl.textContent = txt;
      }
    }
  }

  function bindControls() {
    var langBtns = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener("click", function () {
        applyLang(this.getAttribute("data-lang"));
      });
    }

    var presetBtns = document.querySelectorAll(".preset-btn[data-preset]");
    for (var j = 0; j < presetBtns.length; j++) {
      presetBtns[j].addEventListener("click", function () {
        var key = this.getAttribute("data-preset");
        if (!PRESETS[key]) return;
        state.preset = key;
        for (var k = 0; k < presetBtns.length; k++) {
          presetBtns[k].setAttribute("aria-pressed", presetBtns[k] === this ? "true" : "false");
        }
        updateEstimator();
      });
    }

    var sieveBtns = document.querySelectorAll(".sieve-preset-btn[data-sieve-preset]");
    for (var s = 0; s < sieveBtns.length; s++) {
      sieveBtns[s].addEventListener("click", function () {
        loadSievePreset(this.getAttribute("data-sieve-preset"));
      });
    }

    var sieveInput = document.getElementById("sieve-input");
    if (sieveInput) {
      sieveInput.addEventListener("input", function () {
        state.sieveCustom = true;
        updateSievePlayground();
      });
    }

    var sieveReset = document.getElementById("sieve-reset-btn");
    if (sieveReset) {
      sieveReset.addEventListener("click", function () {
        loadSievePreset(state.sievePreset || "cargo");
      });
    }

    var turnsEl = document.getElementById("turns-slider");
    var contextEl = document.getElementById("context-slider");
    var priceEl = document.getElementById("price-slider");

    if (turnsEl) {
      turnsEl.addEventListener("input", function () {
        state.turns = Number(this.value);
        updateEstimator();
      });
    }
    if (contextEl) {
      contextEl.addEventListener("input", function () {
        state.contextK = Number(this.value);
        updateEstimator();
      });
    }
    if (priceEl) {
      priceEl.addEventListener("input", function () {
        state.price = Number(this.value);
        updateEstimator();
      });
    }


    var qsInstBtns = document.querySelectorAll("[data-qs-install]");
    for (var qi = 0; qi < qsInstBtns.length; qi++) {
      qsInstBtns[qi].addEventListener("click", function () {
        state.qsInstall = this.getAttribute("data-qs-install");
        for (var k = 0; k < qsInstBtns.length; k++) {
          qsInstBtns[k].setAttribute("aria-pressed", qsInstBtns[k] === this ? "true" : "false");
        }
        updateQuickstart();
      });
    }
    var qsProfBtns = document.querySelectorAll("[data-qs-profile]");
    for (var qp = 0; qp < qsProfBtns.length; qp++) {
      qsProfBtns[qp].addEventListener("click", function () {
        state.qsProfile = this.getAttribute("data-qs-profile");
        for (var k = 0; k < qsProfBtns.length; k++) {
          qsProfBtns[k].setAttribute("aria-pressed", qsProfBtns[k] === this ? "true" : "false");
        }
        updateQuickstart();
      });
    }


    var ecoBtns = document.querySelectorAll("[data-eco-cat]");
    for (var ei = 0; ei < ecoBtns.length; ei++) {
      ecoBtns[ei].addEventListener("click", function () {
        state.ecoCat = this.getAttribute("data-eco-cat");
        for (var k = 0; k < ecoBtns.length; k++) {
          ecoBtns[k].setAttribute("aria-pressed", ecoBtns[k] === this ? "true" : "false");
        }
        updateEcosystem();
      });
    }

    var copyBtns = document.querySelectorAll("[data-copy-target], [data-copy-text]");
    for (var c = 0; c < copyBtns.length; c++) {
      copyBtns[c].addEventListener("click", function () {
        var direct = this.getAttribute("data-copy-text");
        if (direct) {
          copyText(direct, this);
          return;
        }
        var targetId = this.getAttribute("data-copy-target");
        var target = targetId ? document.getElementById(targetId) : null;
        if (target) {
          copyText(target.textContent.trim(), this);
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    bindControls();
    if (document.getElementById("sieve-input")) {
      loadSievePreset("cargo");
    }
    applyLang(loadSavedLang());
  });
})();
