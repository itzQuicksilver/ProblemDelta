# Offline diagnostic rule catalog

112 rule categories; regex-based matching is not equivalent to exhaustive compiler or runtime verification. More-specific patterns take precedence.

## js-dom

Browser-specific code may be executing in a non-browser context.

- Check whether the current runtime provides the DOM
- Separate server-only and browser-only execution

Verify: Run in the intended browser or server environment.

## js-tdz

A lexical binding was used before its initialization completed.

- Check declaration order and circular imports
- Move use after initialization or restructure the dependency

Verify: Run the initialization path from a fresh process.

## js-range

An operation was given a value outside its valid range.

- Inspect numeric range, array length or date validity
- Validate input before calling the operation

Verify: Test valid values and boundary cases.

## php-object

An object reference is absent at member access.

- Trace initialization and nullable returns
- Validate the value before accessing members

Verify: Test absent and valid objects.

## php-headers

Response output was sent before an HTTP header modification.

- Find earlier output including whitespace or debug prints
- Set headers before sending body content

Verify: Test response headers and body.

## python-generator

Generator execution or termination violates its protocol.

- Review yield and return behavior
- Avoid re-entering the same generator

Verify: Test repeated iteration and empty input.

## ts-overload

No overload accepts the supplied argument combination.

- Inspect each overload and the actual argument types
- Narrow the arguments or select the intended overload

Verify: Run the TypeScript checker and exercise the call.

## ts-property

A member is absent from the declared type, or its name is misspelled.

- Inspect the inferred type and available members
- Narrow unions before accessing type-specific fields

Verify: Run the TypeScript checker.

## ts-implicit

The compiler cannot infer a sufficiently precise type.

- Check where contextual typing was lost
- Declare the correct parameter or binding type

Verify: Run the TypeScript checker with the same strict settings.

## ts-declaration

Module declarations or type definitions are unavailable.

- Check package exports, module resolution and type declarations
- Verify installed types match the runtime version

Verify: Run the checker with the project tsconfig.

## ts-strict-init

A declared property may be read before initialization.

- Initialize it in the constructor or explicitly model optional state
- Avoid non-null assertions without proof

Verify: Test object construction and first access.

## cpp-vtable

A virtual member implementation or RTTI/link target may be missing.

- Check virtual destructor and member definitions
- Confirm the implementation object is linked

Verify: Rebuild the link target.

## go-interface

A Go interface or assertion is incompatible with the concrete type.

- Compare method sets, receiver types and signatures
- Use checked assertions where appropriate

Verify: Run go test with the intended concrete type.

## go-package

Go package or module layout is inconsistent.

- Check package declarations and go.mod module paths
- Verify dependencies and working directory

Verify: Run go list and go test in the intended module.

## dart-late

A late variable was read before its initialization.

- Trace assignments and lifecycle callbacks
- Initialize before use or model absence explicitly

Verify: Test initialization order.

## json-duplicate

A repeated key can silently replace an earlier value.

- Identify the conflicting values
- Keep distinct keys or choose the intended value

Verify: Parse and inspect the resulting object.

## sql-aggregate

A grouped query mixes aggregate and nonaggregate expressions incorrectly.

- Review grouping keys and aggregate expressions
- Do not add arbitrary grouping columns that change results

Verify: Test grouped results on representative data.

## sql-cardinality

A scalar query or operation receives multiple rows.

- Inspect joins and filters
- Use an appropriate aggregate or set operation if multiple rows are intended

Verify: Test zero, one and multiple matching rows.

## sql-transaction

Transaction state or concurrency prevents the operation from completing.

- Find the first failed operation and transaction scope
- Use appropriate rollback or bounded retry for retryable conflicts

Verify: Test concurrent operations in a test database.

## java-class

A JVM class is missing or incompatible with the current runtime.

- Check classpath, module path and Java version
- Verify the build artifact includes required dependencies

Verify: Launch with the intended JVM and artifact.

## java-initialize

An exception occurred during static initialization.

- Find the underlying cause in the nested stack trace
- Inspect static initialization order and dependencies

Verify: Run initialization in a fresh JVM.

## java-concurrent

A collection or monitor was used in a way incompatible with concurrent modification or lock ownership.

- Review iteration and mutation
- Use the appropriate iterator or synchronization mechanism

Verify: Test repeated concurrent access.

## java-state

An operation violated an API state or argument contract.

- Read the exact API contract and state transitions
- Check actual values and unsupported operations

Verify: Test both legal and illegal states.

## java-abstract

The class does not provide required implementation or is abstract.

- Review base-class/interface method signatures
- Instantiate a concrete implementation

Verify: Compile and exercise the interface.

## csharp-disposed

A resource is used after disposal.

- Inspect using scopes and async lifetime
- Ensure consumers finish before disposal

Verify: Test resource cleanup and later access.

## csharp-await

An asynchronous task is unobserved or cancelled.

- Check awaited tasks and cancellation token propagation
- Handle cancellation separately from failures

Verify: Test completion and cancellation paths.

## rust-match

Pattern matching does not cover all possible values.

- Identify uncovered enum or value cases
- Handle each case or use a deliberate fallback

Verify: Run cargo check and test each variant.

## rust-send

A value lacks the thread-safety guarantees required by this context.

- Inspect captured types and ownership across threads
- Use a suitable thread-safe representation

Verify: Run cargo check and concurrency tests.

## rust-result

A fallible or optional result was ignored or unwrapped without a value.

- Propagate or handle Result/Option explicitly
- Check why the result failed

Verify: Test both successful and error outcomes.

## ruby-frozen

Ruby rejected mutation of a frozen object.

- Find where the object was frozen
- Use a new value or intentional copy instead of mutating shared state

Verify: Test state preservation and modification.

## ruby-constant

A Ruby constant or library is unavailable.

- Check require paths, namespace and gem versions
- Verify autoload configuration

Verify: Start a fresh Ruby process and load the file.

## ruby-block

A block-dependent operation or nonlocal jump occurred outside its valid context.

- Check block forwarding and return behavior
- Supply the intended block or explicit branch

Verify: Test calls with and without the block.

## dart-state

A Dart or Flutter object is used in an invalid lifecycle state.

- Inspect lifecycle and async callbacks
- Cancel work or check state before accessing disposed objects

Verify: Test navigation and asynchronous completion.

## dart-overflow

Widget layout constraints cannot accommodate the child.

- Inspect available constraints and content size
- Use flexible layout or scrolling where intended

Verify: Test different screen sizes and text scales.

## encoding-bom

The parser encountered a character not allowed at this location.

- Check encoding, invisible characters and copied punctuation
- Replace only characters that violate the language syntax

Verify: Parse the corrected file.

## python-name

A referenced name may not exist in the active scope, or its spelling/case differs from its declaration.

- Locate the declaration and compare spelling and scope
- Check whether an import or assignment is missing
- Do not create a placeholder variable without understanding its intended value

Verify: Run the smallest execution path that references the name.

## unbound-local

A local variable can be read along a path where it has not been initialized.

- Inspect assignments in branches, loops and exception handlers
- Initialize it with a meaningful value or return early on the missing path

Verify: Test every branch, including empty inputs.

## indent

Block indentation is inconsistent or incomplete.

- Inspect the preceding block header
- Use consistent spaces and align statements at the intended nesting level

Verify: Re-run the parser or language checker.

## missing-import

The requested module, header or package cannot be resolved in the current environment.

- Check exact import and module path
- Check interpreter, SDK, build target and dependency manifest
- Install only the intended dependency in the correct environment if necessary

Verify: Resolve the import with the same interpreter or build configuration.

## import-cycle

Modules depend on each other before initialization completes.

- Trace the dependency cycle
- Move shared definitions to a lower-level module or delay the dependency where appropriate

Verify: Import modules from a fresh process.

## import-symbol

A requested symbol is absent from the resolved module or unavailable at initialization.

- Inspect the module exports and installed version
- Check for local files shadowing the intended module
- Review circular imports

Verify: Verify the import in a fresh process.

## divzero

A denominator is or can become zero.

- Trace the denominator to its input
- Validate zero explicitly and choose the correct fallback or error

Verify: Test zero, nonzero and boundary inputs.

## index

An index exceeds the valid collection bounds or uses the wrong indexing convention.

- Inspect collection size and index origin
- Check loop bounds and empty collections

Verify: Test first, last, empty and out-of-range positions.

## key

A dictionary or map lookup uses a key that is not present.

- Inspect actual keys and their types
- Validate required keys or use an explicit optional lookup

Verify: Test missing and present keys.

## null

A reference may be missing at the point where it is dereferenced.

- Trace initialization and optional values
- Guard the absent case or ensure the value is created first
- Avoid hiding the failure with a blanket catch

Verify: Test both initialized and absent values.

## attribute

The receiver does not expose the requested member, possibly because it is a different type.

- Inspect the receiver type and API version
- Check member spelling and initialization

Verify: Test the member access on a representative object.

## call

The value used as a function or constructor is not callable in this context.

- Inspect the actual value and imports
- Check whether a variable shadows a function
- Verify method binding and invocation syntax

Verify: Call the intended function with a minimal input.

## arity

The call does not match the function signature.

- Inspect the exact declaration and overloads
- Match required parameters, names and argument order

Verify: Exercise the corrected call.

## conversion

A value cannot be parsed or converted to the requested representation.

- Inspect the actual input, whitespace and locale
- Validate before conversion and report invalid input

Verify: Test valid, empty and malformed input.

## overflow

The result exceeds the numeric type or representation.

- Check range and units of operands
- Choose a wider or arbitrary precision type if appropriate

Verify: Test numeric limits and negative inputs.

## type

An operation receives a value or type that is incompatible with its contract.

- Compare expected and actual types
- Check the source of the value and required conversion
- Avoid coercion that silently loses information

Verify: Test representative valid and invalid types.

## recursion

Calls are nested too deeply, commonly because recursion lacks a terminating path.

- Trace the recursive call and base case
- Check for cycles or recursive property access

Verify: Test a small terminating case and a larger input.

## memory

The program could not obtain required memory.

- Inspect allocations and unbounded data structures
- Measure memory and release resources appropriately

Verify: Reproduce with controlled data sizes and monitor memory.

## file-not-found

The requested path is missing or resolved relative to a different working directory.

- Check working directory and exact case-sensitive path
- Distinguish missing input from missing output directory

Verify: Run with a known existing path.

## permission

The process lacks access to a resource, or another process locks it.

- Inspect file ownership and permissions
- Check whether a process is holding the file
- Avoid broad privilege escalation

Verify: Retry with the minimum required access.

## address

Another process is already bound to the requested network address or port.

- Identify the process using the port
- Choose an available port or stop only your own conflicting service

Verify: Restart and verify the service binds successfully.

## network

The connection was refused, interrupted or could not reach its endpoint.

- Check service availability, host and port
- Inspect network configuration and service logs

Verify: Retry against a known reachable service.

## dns

The host name could not be resolved.

- Check hostname spelling and DNS configuration
- Confirm the expected network is connected

Verify: Resolve the hostname before retrying.

## timeout

An operation exceeded its allowed time.

- Inspect the slow operation and dependency latency
- Handle timeouts and cancellation explicitly

Verify: Test normal and delayed responses.

## tls

Certificate validation or TLS negotiation failed.

- Check hostname, certificate chain, clock and trust store
- Do not disable certificate verification as a routine fix

Verify: Repeat the connection with valid trust configuration.

## auth

The request lacks valid authentication or required authorization.

- Check intended identity and token expiry
- Verify permission scope without exposing secrets

Verify: Test with an authorized account and a negative case.

## async

An asynchronous operation was not awaited, handled, or completed correctly.

- Follow the async control flow
- Await or return the operation and handle errors at the proper boundary

Verify: Test success, rejection and cancellation.

## assert

An assertion or test expectation does not match the observed result.

- Compare expected and actual values
- Identify whether the implementation or expectation is incorrect

Verify: Re-run the specific test and nearby regression tests.

## test

A test runner reported a failing test.

- Read the failing assertion and stack trace
- Reproduce that test in isolation
- Check setup and fixtures

Verify: Re-run the test and the relevant suite.

## rust-borrow

Rust borrowing rules reject overlapping incompatible access.

- Inspect the lifetime of the existing borrow
- Shorten the borrow scope or reorganize ownership

Verify: Run cargo check and tests.

## rust-move

A value was moved and later used without ownership.

- Trace the move and later use
- Borrow instead when ownership transfer is unnecessary
- Clone only when duplication is semantically correct

Verify: Run cargo check and tests.

## rust-lifetime

A reference may outlive the data it points to.

- Identify the owner and lifetime relationship
- Return owned data or restructure the borrow appropriately

Verify: Run cargo check.

## rust-trait

A type lacks a required trait implementation or bound.

- Inspect the trait contract and generic bounds
- Use a compatible type or implement the required behavior

Verify: Run cargo check and relevant tests.

## linker

A declaration was compiled but its implementation was not linked.

- Inspect build target source files, library dependencies and symbol signature
- Check ABI and link order where applicable

Verify: Rebuild the complete target.

## duplicate-symbol

The same symbol is defined more than once in an incompatible scope or linked unit.

- Locate each definition
- Keep one definition or rename distinct symbols

Verify: Rebuild the target.

## pointer

Memory was accessed outside its valid lifetime, bounds or permissions.

- Locate the first invalid access in the stack trace
- Inspect pointer initialization, allocation size and ownership
- Use a debugger or sanitizer

Verify: Reproduce under a sanitizer or debugger.

## go-unused

Go requires local declarations and imports to be used.

- Determine whether the unused value is intentional
- Remove it or use it meaningfully

Verify: Run go test or go build.

## go-race

Concurrent access or synchronization violates the program contract.

- Inspect shared state and lock/channel ownership
- Use appropriate synchronization and avoid deadlocks

Verify: Run relevant concurrency tests and the race detector.

## deadlock

Operations are waiting on resources that cannot progress.

- Trace lock order and blocked operations
- Keep critical sections narrow and use a consistent acquisition order

Verify: Test concurrent operations and timeout behavior.

## java-symbol

A compiler could not resolve the indicated symbol in the current scope or build configuration.

- Check imports, package/namespace, spelling and visibility
- Check source target and dependency configuration

Verify: Rebuild with the same toolchain.

## java-checked

A checked exception is not handled or declared as required.

- Determine whether to recover locally or propagate via the method contract
- Catch the specific exception, not all errors

Verify: Test the exception path.

## access

The symbol is not visible from this location.

- Inspect access modifiers and module boundaries
- Use the public interface or change visibility only when intended

Verify: Compile the caller and check API design.

## return

A function may finish without returning its declared result.

- Trace all branches
- Return a meaningful value or change the contract if no result is intended

Verify: Test every return path.

## generic

Generic parameters cannot be inferred or do not satisfy constraints.

- Review the generic declaration, type arguments and constraints
- Supply explicit arguments only when appropriate

Verify: Compile the corrected expression.

## immutable

An assignment attempts to change a binding or property that is immutable.

- Determine whether mutation or a new value is intended
- Use a mutable binding only if necessary

Verify: Test state updates and invariants.

## json

JSON text violates the JSON grammar or contains extra content.

- Check quotes, commas, nesting and trailing data
- Use a strict parser rather than ad hoc string construction

Verify: Parse a representative JSON document.

## yaml

YAML structure or mapping keys are invalid or ambiguous.

- Check indentation, quoting and duplicate keys
- Validate against the intended schema

Verify: Parse with the actual YAML consumer.

## html

Markup nesting or attribute structure is invalid.

- Check matching tags, void elements and attribute names
- Validate with the intended HTML parser

Verify: Render and validate the affected markup.

## css

A CSS declaration or rule is invalid or unsupported in the target context.

- Check the property spelling, units and value grammar
- Verify browser and preprocessor support

Verify: Inspect computed styles in the target browser.

## sql-column

The query references a column that is not visible in this schema or alias scope.

- Check table schema and aliases
- Check quoting and case rules for the database

Verify: Run a read-only query against the intended schema.

## sql-table

The query refers to a missing or inaccessible relation.

- Check database, schema and migrations
- Verify privileges and relation name

Verify: Inspect the schema and retry a safe query.

## sql-constraint

A write violates a database integrity constraint.

- Identify the specific constraint and conflicting data
- Correct input or transaction logic instead of disabling constraints

Verify: Test valid and conflicting inputs in a test database.

## sql-syntax

The query is invalid for the selected SQL dialect.

- Check clause order, parentheses and quoting
- Use parameter binding rather than string concatenation

Verify: Validate a read-only or test-database query.

## dependency-version

Dependency constraints cannot be satisfied together.

- Compare declared and installed versions
- Review lockfile and peer requirements
- Avoid force-installing incompatible packages

Verify: Perform a clean dependency resolution in a controlled environment.

## command

The executable is absent from the shell PATH or its configured location.

- Check the command spelling and selected environment
- Locate the actual executable and verify PATH

Verify: Run the executable version command manually.

## build

A compiler or build tool reported failure; a more specific earlier diagnostic may be the cause.

- Find the first actionable compiler diagnostic
- Check configuration and affected source
- Avoid treating downstream errors as independent

Verify: Rebuild after correcting the earliest cause.

## python-stop

An iterator was exhausted or an iterator termination escaped its intended boundary.

- Check the iterator protocol and empty iterable cases
- Use next with a default only when appropriate

Verify: Test empty and exhausted iterators.

## python-io

An I/O operation used an incompatible path or stream state.

- Inspect the intended path type and stream lifecycle
- Choose the correct open/create mode

Verify: Test missing, existing and incompatible paths.

## unicode

Text bytes and character encoding do not match.

- Determine the actual encoding
- Decode or encode explicitly without discarding data blindly

Verify: Test non-ASCII and malformed data.

## regex

The regular expression is not valid for the selected regex engine.

- Inspect escaping, groups and character classes
- Check whether the host language also interprets backslashes

Verify: Test the regex against matching and nonmatching strings.

## js-cors

A browser rejected a cross-origin request due to policy or configuration.

- Inspect request origin, preflight and server response headers
- Configure only the intended allowed origins

Verify: Verify in the actual browser with a permitted origin.

## js-event

Listeners may be accumulating without cleanup.

- Trace registration and removal across component lifecycles
- Avoid simply increasing the listener limit

Verify: Repeat the operation and measure listener count.

## cpp-template

A C++ template argument or constraint cannot be satisfied.

- Identify the first substitution diagnostic
- Check concepts, overloads and dependent types

Verify: Compile a minimal template instantiation.

## cpp-header

A preprocessor directive or include structure is inconsistent.

- Review include guards and conditional directives
- Check macro definitions for collisions

Verify: Preprocess and rebuild the translation unit.

## cpp-const

A conversion or call attempts to remove const or volatile qualification.

- Check whether mutation is intended
- Use a const-correct API instead of casting away qualifiers

Verify: Compile and test access through const references.

## csharp-assembly

An assembly dependency is missing, incompatible or built for a different platform.

- Check target framework, architecture and referenced assembly versions

Verify: Restore and rebuild with the intended SDK.

## go-channel

A channel operation occurs in an invalid lifecycle state.

- Identify the channel owner and closure responsibility
- Coordinate producers and consumers

Verify: Run concurrency and shutdown tests.

## php-include

PHP could not read the requested include or stream.

- Check path, permissions and working directory
- Use the appropriate project-root-relative path

Verify: Run the entry point in the target environment.

## html-accessibility

Markup may lack an accessible label or valid accessibility semantics.

- Inspect the role and accessible name
- Use meaningful native labels and semantics

Verify: Test with keyboard navigation and an accessibility checker.

## sql-connection

A database connection cannot be established or a connection pool is exhausted.

- Check service availability and configuration
- Inspect pool lifecycle and limits

Verify: Test normal connections and cleanup.

## disk

Storage or quota is exhausted.

- Check free space, temporary files and applicable quotas
- Remove only confirmed disposable data

Verify: Retry after verifying available storage.

## broken-pipe

A stream was written after the receiving end closed.

- Inspect process or network peer lifecycle
- Handle closed streams and cleanup appropriately

Verify: Test early peer disconnects.

## dependency-lock

The dependency lockfile is inconsistent with the manifest.

- Compare manifest and lockfile changes
- Regenerate the lockfile using the intended tool version if appropriate

Verify: Verify a reproducible clean install.

## version

The dependency or source requires a different runtime/toolchain version.

- Inspect supported version ranges
- Select the intended version and avoid mixing environments

Verify: Check version and rerun the build or program.

## syntax

The parser cannot interpret the source structure at or before the indicated location.

- Inspect the previous line and matching delimiters
- Check quotes, punctuation and language syntax

Verify: Re-run the parser and check the next diagnostic.

## unused

The checker found a declaration whose value appears unused.

- Check whether it is required by an API or side effect
- Remove it only if genuinely redundant

Verify: Re-run the checker and relevant tests.

## format

A line contains trailing whitespace flagged by a style checker.

- Remove only whitespace outside meaningful literal content

Verify: Re-run the formatter or linter.
