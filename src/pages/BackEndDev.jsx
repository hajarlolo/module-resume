import React, { useState } from 'react';

/* ─── Inline styles scoped to this component ─── */
const S = {
  root: {
    maxWidth: '1100px',
    margin: '0 auto',
    paddingBottom: '4rem',
    fontFamily: 'inherit',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2.5rem',
  },
  tabs: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    justifyContent: 'center',
    marginBottom: '2rem',
  },
  tab: (active) => ({
    padding: '8px 16px',
    borderRadius: '20px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: active ? 700 : 500,
    fontSize: '0.85rem',
    background: active ? 'var(--accent, #6366f1)' : 'var(--surface-2, #f1f5f9)',
    color: active ? '#fff' : 'var(--text, #334155)',
    transition: 'all 0.2s',
  }),
  sectionTitle: {
    fontSize: '0.75rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: 'var(--accent, #6366f1)',
    marginTop: '2rem',
    marginBottom: '0.75rem',
    borderBottom: '1px solid var(--border, #e2e8f0)',
    paddingBottom: '4px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '12px',
    marginBottom: '1rem',
  },
  card: {
    background: 'var(--surface-2, #f8fafc)',
    border: '1px solid var(--border, #e2e8f0)',
    borderRadius: '10px',
    padding: '12px 14px',
  },
  cmd: {
    fontFamily: 'monospace',
    fontSize: '0.8rem',
    color: 'var(--accent, #6366f1)',
    marginBottom: '4px',
    wordBreak: 'break-all',
  },
  cmdDesc: {
    fontSize: '0.8rem',
    color: 'var(--text-muted, #64748b)',
  },
  conceptGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '12px',
    marginBottom: '1rem',
  },
  conceptCard: {
    background: 'var(--surface-2, #f8fafc)',
    border: '1px solid var(--border, #e2e8f0)',
    borderRadius: '10px',
    padding: '14px',
  },
  conceptCardH4: {
    margin: '0 0 8px',
    fontSize: '0.85rem',
    fontWeight: 700,
    color: 'var(--text, #334155)',
  },
  pillList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
  },
  pill: {
    background: 'var(--surface, #fff)',
    border: '1px solid var(--border, #e2e8f0)',
    borderRadius: '6px',
    padding: '2px 8px',
    fontSize: '0.75rem',
    fontFamily: 'monospace',
    color: 'var(--text, #334155)',
  },
  tagLabel: (color) => {
    const map = {
      blue:   { bg: '#dbeafe', color: '#1d4ed8' },
      green:  { bg: '#dcfce7', color: '#15803d' },
      purple: { bg: '#ede9fe', color: '#7c3aed' },
      coral:  { bg: '#fee2e2', color: '#b91c1c' },
      amber:  { bg: '#fef3c7', color: '#b45309' },
    };
    const c = map[color] || map.blue;
    return {
      display: 'inline-block',
      background: c.bg,
      color: c.color,
      borderRadius: '6px',
      padding: '3px 10px',
      fontSize: '0.75rem',
      fontWeight: 700,
      marginBottom: '6px',
      marginTop: '1rem',
    };
  },
  codeBlock: {
    background: '#0f172a',
    borderRadius: '10px',
    padding: '16px 18px',
    overflowX: 'auto',
    marginBottom: '8px',
  },
  pre: {
    margin: 0,
    fontFamily: 'monospace',
    fontSize: '0.78rem',
    lineHeight: 1.65,
    color: '#e2e8f0',
    whiteSpace: 'pre',
  },
};

/* ─── Syntax-highlighted code renderer ─── */
function Code({ children }) {
  // Simple token coloring via dangerouslySetInnerHTML on a pre-escaped string
  const html = children
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    // strings
    .replace(/('([^'\\]|\\.)*')/g, '<span style="color:#86efac">$1</span>')
    // keywords
    .replace(/\b(class|extends|public|protected|function|return|use|new|true|false|null|void|static|fn|array|bool)\b/g,
      '<span style="color:#93c5fd">$1</span>')
    // methods / functions
    .replace(/\b([a-zA-Z_][a-zA-Z0-9_]*)\s*(?=\()/g, (m, name) =>
      `<span style="color:#fde68a">${name}</span>`)
    // comments
    .replace(/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/g, '<span style="color:#6b7280;font-style:italic">$1</span>')
    // $variables
    .replace(/(\$[a-zA-Z_][a-zA-Z0-9_]*)/g, '<span style="color:#f9a8d4">$1</span>');

  return (
    <div style={S.codeBlock}>
      <pre style={S.pre} dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

function Tag({ color, children }) {
  return <div style={S.tagLabel(color)}>{children}</div>;
}

function Pill({ children }) {
  return <span style={S.pill}>{children}</span>;
}

function ConceptCard({ title, pills }) {
  return (
    <div style={S.conceptCard}>
      <h4 style={S.conceptCardH4}>{title}</h4>
      <div style={S.pillList}>
        {pills.map((p) => <Pill key={p}>{p}</Pill>)}
      </div>
    </div>
  );
}

function CmdCard({ cmd, desc }) {
  return (
    <div style={S.card}>
      <div style={S.cmd}>{cmd}</div>
      <div style={S.cmdDesc}>{desc}</div>
    </div>
  );
}

/* ─── Tab panels ─── */

function CommandsPanel() {
  const composerCmds = [
    { cmd: 'composer create-project laravel/laravel app-name', desc: 'Create a new Laravel project' },
    { cmd: 'composer install', desc: 'Install dependencies from composer.lock' },
    { cmd: 'composer require vendor/package', desc: 'Add a new package dependency' },
    { cmd: 'composer update', desc: 'Update all dependencies' },
    { cmd: 'composer dump-autoload', desc: 'Regenerate autoload files' },
  ];
  const controllerCmds = [
    { cmd: 'php artisan make:controller UserController', desc: 'Basic controller' },
    { cmd: 'php artisan make:controller UserController --resource', desc: 'Resource controller (index, create, store, show, edit, update, destroy)' },
    { cmd: 'php artisan make:controller UserController --api', desc: 'API resource controller (no create/edit)' },
    { cmd: 'php artisan make:controller UserController --model=User', desc: 'Resource controller with model binding' },
    { cmd: 'php artisan make:controller UserController --invokable', desc: 'Single-action controller (__invoke)' },
  ];
  const modelCmds = [
    { cmd: 'php artisan make:model Post', desc: 'Basic model' },
    { cmd: 'php artisan make:model Post -m', desc: 'Model + migration' },
    { cmd: 'php artisan make:model Post -mc', desc: 'Model + migration + controller' },
    { cmd: 'php artisan make:model Post -mcs', desc: 'Model + migration + controller + seeder' },
    { cmd: 'php artisan make:model Post --all', desc: 'Model + migration + controller + factory + seeder + policy' },
  ];
  const factoryCmds = [
    { cmd: 'php artisan make:factory PostFactory --model=Post', desc: 'Create factory linked to Post model' },
    { cmd: 'php artisan make:seeder PostSeeder', desc: 'Generate a dedicated post seeder class' },
    { cmd: 'php artisan db:seed', desc: 'Run DatabaseSeeder and all called seeders' },
    { cmd: 'php artisan db:seed --class=PostSeeder', desc: 'Run only the PostSeeder class' },
    { cmd: 'php artisan migrate:fresh --seed', desc: 'Rebuild schema then seed from scratch' },
  ];
  const migrationCmds = [
    { cmd: 'php artisan make:migration create_posts_table', desc: 'Create migration (auto-detects create vs update)' },
    { cmd: 'php artisan make:migration add_status_to_posts_table --table=posts', desc: 'Alter existing table migration' },
    { cmd: 'php artisan migrate', desc: 'Run pending migrations' },
    { cmd: 'php artisan migrate:rollback', desc: 'Rollback last batch' },
    { cmd: 'php artisan migrate:fresh --seed', desc: 'Drop all tables, re-run + seed' },
    { cmd: 'php artisan migrate:status', desc: 'Show migration status' },
  ];
  const requestCmds = [
    { cmd: 'php artisan make:request StorePostRequest', desc: 'Form request with authorize() + rules()' },
    { cmd: 'php artisan make:middleware EnsureIsAdmin', desc: 'HTTP middleware class' },
    { cmd: 'php artisan route:list', desc: 'List all registered routes' },
    { cmd: 'php artisan serve', desc: 'Start local dev server' },
  ];

  return (
    <>
      <div style={S.sectionTitle}>Composer</div>
      <div style={S.grid}>{composerCmds.map(c => <CmdCard key={c.cmd} {...c} />)}</div>

      <div style={S.sectionTitle}>Artisan — Controllers</div>
      <div style={S.grid}>{controllerCmds.map(c => <CmdCard key={c.cmd} {...c} />)}</div>

      <div style={S.sectionTitle}>Artisan — Models</div>
      <div style={S.grid}>{modelCmds.map(c => <CmdCard key={c.cmd} {...c} />)}</div>

      <div style={S.sectionTitle}>Artisan — Factories &amp; Seeders</div>
      <div style={S.grid}>{factoryCmds.map(c => <CmdCard key={c.cmd} {...c} />)}</div>

      <div style={S.sectionTitle}>Artisan — Migrations</div>
      <div style={S.grid}>{migrationCmds.map(c => <CmdCard key={c.cmd} {...c} />)}</div>

      <div style={S.sectionTitle}>Artisan — Requests &amp; Middleware</div>
      <div style={S.grid}>{requestCmds.map(c => <CmdCard key={c.cmd} {...c} />)}</div>
    </>
  );
}

function MigrationsPanel() {
  return (
    <>
      <div style={S.conceptGrid}>
        <ConceptCard title="Column types" pills={['id()','string()','text()','integer()','bigInteger()','boolean()','decimal()','date()','timestamp()','json()','enum()','foreignId()','uuid()','timestamps()','softDeletes()']} />
        <ConceptCard title="Column modifiers" pills={['->nullable()','->default()','->unique()','->index()','->unsigned()','->after(\'col\')','->comment()','->constrained()']} />
      </div>

      <Tag color="coral">Create Migration</Tag>
      <Code>{`public function up(): void
{
    Schema::create('posts', function (Blueprint $table) {
        $table->id();
        $table->foreignId('user_id')->constrained()->cascadeOnDelete();
        $table->string('title');
        $table->string('slug')->unique();
        $table->text('body')->nullable();
        $table->enum('status', ['draft', 'published'])->default('draft');
        $table->decimal('price', 8, 2)->nullable();
        $table->json('meta')->nullable();
        $table->timestamp('published_at')->nullable();
        $table->timestamps();
        $table->softDeletes();
    });
}

public function down(): void
{
    Schema::dropIfExists('posts');
}`}</Code>

      <Tag color="amber">Alter Migration</Tag>
      <Code>{`Schema::table('posts', function (Blueprint $table) {
    $table->string('excerpt')->nullable()->after('title');
    $table->dropColumn('old_field');
    $table->string('title', 500)->change();  // modify existing
    $table->index(['user_id', 'status']);    // composite index
});`}</Code>
    </>
  );
}

function ModelsPanel() {
  return (
    <>
      <div style={S.conceptGrid}>
        <ConceptCard title="Key properties" pills={['$fillable','$guarded','$hidden','$casts','$table','$primaryKey','$timestamps','$with']} />
        <ConceptCard title="Relationships" pills={['hasOne','hasMany','belongsTo','belongsToMany','hasManyThrough','morphMany']} />
      </div>

      <Tag color="purple">Model Definition</Tag>
      <Code>{`class Post extends Model
{
    use HasFactory, SoftDeletes;

    protected $table    = 'posts';           // optional if standard
    protected $fillable = ['title', 'body', 'user_id'];
    protected $hidden   = ['secret_key'];
    protected $casts    = [
        'published_at' => 'datetime',
        'is_active'    => 'boolean',
        'meta'         => 'array',
    ];
    protected $with = ['user'];   // eager load by default

    // Relationships
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function comments(): HasMany
    {
        return $this->hasMany(Comment::class);
    }

    public function tags(): BelongsToMany
    {
        return $this->belongsToMany(Tag::class)->withTimestamps();
    }

    // Accessor (Laravel 9+ syntax)
    protected function title(): Attribute
    {
        return Attribute::make(
            get: fn($val) => ucfirst($val),
            set: fn($val) => strtolower($val),
        );
    }

    // Query scope
    public function scopePublished($query)
    {
        return $query->whereNotNull('published_at');
    }
}`}</Code>

      <Tag color="green">Eloquent Query Examples</Tag>
      <Code>{`Post::all();
Post::find(1);
Post::findOrFail(1);
Post::where('active', true)->orderBy('created_at', 'desc')->get();
Post::with('comments.user')->published()->paginate(15);
Post::withCount('comments')->get();
Post::firstOrCreate(['slug' => $slug], ['title' => $title]);
Post::updateOrCreate(['id' => $id], $data);`}</Code>
    </>
  );
}

function FactoriesSeedersPanel() {
  return (
    <>
      <div style={S.conceptGrid}>
        <ConceptCard title="Factory basics" pills={['definition()','fake()','state()','published()','draft()','for($user)','make()','create()']} />
        <ConceptCard title="Seeder flow" pills={['User::factory()','Post::factory()','DatabaseSeeder::call()','Parent before child','db:seed','db:seed --class=...']} />
      </div>

      <Tag color="purple">database/factories/PostFactory.php</Tag>
      <Code>{`class PostFactory extends Factory
{
    protected $model = Post::class;

    public function definition(): array
    {
        return [
            'user_id'      => User::factory(),
            'title'        => fake()->sentence(),
            'slug'         => fake()->unique()->slug(),
            'body'         => fake()->paragraphs(3, true),
            'status'       => fake()->randomElement(['draft', 'published']),
            'price'        => fake()->randomFloat(2, 5, 200),
            'published_at' => fake()->optional()->dateTimeBetween('-1 year', 'now'),
        ];
    }

    // Factory states
    public function published(): static
    {
        return $this->state(['status' => 'published', 'published_at' => now()]);
    }

    public function draft(): static
    {
        return $this->state(['status' => 'draft', 'published_at' => null]);
    }
}`}</Code>

      <Tag color="blue">database/seeders/PostSeeder.php</Tag>
      <Code>{`class PostSeeder extends Seeder
{
    public function run(): void
    {
        User::factory(10)->create()->each(function ($user) {
            Post::factory(5)->published()->for($user)->create();
            Post::factory(2)->draft()->for($user)->create();
        });
    }
}`}</Code>

      <Tag color="green">database/seeders/DatabaseSeeder.php</Tag>
      <Code>{`class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            UserSeeder::class,
            PostSeeder::class,
        ]);
    }
}`}</Code>

      <Tag color="amber">Key Concepts</Tag>
      <Code>{`// fake() is the global helper for Faker\\Factory - use it inside definition() only
// User::factory() as a value automatically creates a related user (nested factory)
// States let you create variations:
Post::factory()->published()->count(5)->create();

// for($user) sets the user_id foreign key automatically
Post::factory()->for($user)->create();

// make() creates instances without saving; create() persists to DB
Post::factory()->make();
Post::factory()->create();

// In DatabaseSeeder, order matters: seed parent tables before children`}</Code>
    </>
  );
}

function ControllersPanel() {
  return (
    <>
      <div style={S.conceptGrid}>
        <ConceptCard title="Resource methods" pills={['index()','create()','store(Request)','show($id)','edit($id)','update(Request, $id)','destroy($id)']} />
        <ConceptCard title="Key features" pills={['Route Model Binding','Dependency Injection','Form Requests','Resource responses']} />
      </div>

      <Tag color="blue">Resource Controller</Tag>
      <Code>{`class PostController extends Controller
{
    public function index()
    {
        $posts = Post::paginate(10);
        return view('posts.index', compact('posts'));
    }

    public function store(StorePostRequest $request)
    {
        $post = Post::create($request->validated());
        return redirect()->route('posts.show', $post)
                         ->with('success', 'Post created!');
    }

    public function show(Post $post)  // Route Model Binding
    {
        return view('posts.show', compact('post'));
    }

    public function update(UpdatePostRequest $request, Post $post)
    {
        $post->update($request->validated());
        return back()->with('success', 'Updated!');
    }

    public function destroy(Post $post)
    {
        $post->delete();
        return redirect()->route('posts.index');
    }
}`}</Code>

      <Tag color="green">API Resource Controller</Tag>
      <Code>{`public function index()
{
    return PostResource::collection(Post::all());
}

public function store(StorePostRequest $request)
{
    $post = Post::create($request->validated());
    return new PostResource($post);  // 201 Created
}

public function destroy(Post $post)
{
    $post->delete();
    return response()->json([], 204);
}`}</Code>
    </>
  );
}

function RequestsPanel() {
  return (
    <>
      <div style={S.conceptGrid}>
        <ConceptCard title="Key methods" pills={['authorize()','rules()','messages()','attributes()','prepareForValidation()','validated()','safe()']} />
        <ConceptCard title="Common rules" pills={['required','nullable','string','integer','email','min:n','max:n','unique:table','exists:table,col','confirmed','array','in:a,b,c','date','image','mimes:jpg,png']} />
      </div>

      <Tag color="blue">Form Request Class</Tag>
      <Code>{`class StorePostRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('create', Post::class);
    }

    public function rules(): array
    {
        return [
            'title'  => ['required', 'string', 'max:255'],
            'body'   => ['required', 'string'],
            'status' => ['required', Rule::in(['draft', 'published'])],
            'tags'   => ['nullable', 'array'],
            'tags.*' => ['exists:tags,id'],
            'image'  => ['nullable', 'image', 'mimes:jpg,png', 'max:2048'],
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'A title is required.',
        ];
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'slug' => Str::slug($this->title),
        ]);
    }
}

// In controller — only validated data
$data  = $request->validated();
$title = $request->safe()->only(['title', 'body']);`}</Code>
    </>
  );
}

function MiddlewarePanel() {
  return (
    <>
      <div style={S.conceptGrid}>
        <ConceptCard title="Built-in middleware" pills={['auth','auth:api','guest','verified','throttle:60,1','can:permission','signed']} />
        <ConceptCard title="Registration (bootstrap/app.php)" pills={['->withMiddleware()','->alias()','->appendToGroup()','Route::middleware()']} />
      </div>

      <Tag color="amber">Middleware Class</Tag>
      <Code>{`class EnsureIsAdmin
{
    public function handle(Request $request, Closure $next): Response
    {
        if (!$request->user() || !$request->user()->isAdmin()) {
            return redirect('/')->with('error', 'Unauthorized');
        }
        return $next($request);  // pass to next middleware/controller
    }
}

// Terminable middleware — runs AFTER response sent
public function terminate(Request $request, Response $response): void
{
    // logging, cleanup...
}`}</Code>

      <Tag color="green">Registering &amp; Applying</Tag>
      <Code>{`// bootstrap/app.php (Laravel 11)
$app->withMiddleware(function (Middleware $middleware) {
    $middleware->alias([
        'admin' => EnsureIsAdmin::class,
    ]);
});

// On a route
Route::get('/admin', [AdminController::class, 'index'])
       ->middleware('admin');

// On a group
Route::middleware(['auth', 'admin'])->group(function() {
    Route::resource('posts', PostController::class);
});

// In controller constructor
public function __construct()
{
    $this->middleware('auth')->except(['index', 'show']);
}`}</Code>
    </>
  );
}

function RoutesPanel() {
  return (
    <>
      <div style={S.conceptGrid}>
        <ConceptCard title="HTTP verbs" pills={['Route::get','Route::post','Route::put','Route::patch','Route::delete','Route::any','Route::match']} />
        <ConceptCard title="Route files" pills={['routes/web.php','routes/api.php','routes/console.php','routes/channels.php']} />
      </div>

      <Tag color="purple">Route Patterns</Tag>
      <Code>{`// Basic
Route::get('/posts', [PostController::class, 'index'])->name('posts.index');

// Resource (generates all 7 routes)
Route::resource('posts', PostController::class);
Route::apiResource('posts', PostController::class);  // 5 routes

// Route parameters
Route::get('/posts/{post}', [PostController::class, 'show']);  // model binding
Route::get('/posts/{post?}', $cb)->default('post', null);      // optional

// Constraints
Route::get('/users/{id}', ...)->where('id', '[0-9]+');

// Groups
Route::prefix('admin')->name('admin.')
     ->middleware(['auth', 'admin'])
     ->group(function() {
         Route::resource('posts', AdminPostController::class);
     });

// URL generation
route('posts.show', $post);          // /posts/1
route('posts.show', ['post' => 1]);  // explicit
redirect()->route('posts.index');`}</Code>
    </>
  );
}

function ViewsPanel() {
  return (
    <>
      <div style={S.conceptGrid}>
        <ConceptCard title="Blade directives" pills={['@extends','@section','@yield','@include','@component','@slot','@foreach','@forelse','@if / @else','@auth / @guest','@can','@error','@csrf','@method','@stack/@push']} />
        <ConceptCard title="Output" pills={['{{ $var }}','{!! $html !!}',"{{ old('field') }}",'{{ $loop->index }}','{{ $loop->first }}','{{ $loop->last }}']} />
      </div>

      <Tag color="coral">Blade Layout Pattern</Tag>
      <Code>{`{{-- layouts/app.blade.php --}}
<!DOCTYPE html>
<html>
<head>
    <title>@yield('title', 'App')</title>
    @stack('styles')
</head>
<body>
    @yield('content')
    @stack('scripts')
</body>
</html>

{{-- posts/index.blade.php --}}
@extends('layouts.app')

@section('title', 'All Posts')

@section('content')
    @if(session('success'))
        <div>{{ session('success') }}</div>
    @endif

    @forelse($posts as $post)
        <div>{{ $post->title }} — {{ $post->user->name }}</div>
    @empty
        <p>No posts found.</p>
    @endforelse

    {{ $posts->links() }}  {{-- pagination --}}
@endsection

@push('scripts')
    <script>console.log('loaded')</script>
@endpush`}</Code>

      <Tag color="green">Forms &amp; Validation Errors</Tag>
      <Code>{`<form method="POST" action="{{ route('posts.store') }}">
    @csrf
    @method('PUT')  {{-- for PUT/PATCH/DELETE --}}

    <input name="title" value="{{ old('title', $post->title) }}">

    @error('title')
        <span>{{ $message }}</span>
    @enderror

    <button>Save</button>
</form>`}</Code>
    </>
  );
}

/* ─── Tab config ─── */
const TABS = [
  { id: 'commands',          label: '⌨ Commands',         Panel: CommandsPanel },
  { id: 'migrations',        label: 'Migrations',          Panel: MigrationsPanel },
  { id: 'models',            label: 'Models',              Panel: ModelsPanel },
  { id: 'factories-seeders', label: 'Factories & Seeders', Panel: FactoriesSeedersPanel },
  { id: 'controllers',       label: 'Controllers',         Panel: ControllersPanel },
  { id: 'requests',          label: 'Requests',            Panel: RequestsPanel },
  { id: 'middleware',        label: 'Middleware',           Panel: MiddlewarePanel },
  { id: 'routes',            label: 'Routes',              Panel: RoutesPanel },
  { id: 'views',             label: 'Views',               Panel: ViewsPanel },
];

/* ─── Main component ─── */
const BackEndDev = ({ currentChapter, currentMode }) => {
  const [activeTab, setActiveTab] = useState('commands');
  const ActivePanel = TABS.find(t => t.id === activeTab)?.Panel ?? CommandsPanel;

  return (
    <div style={S.root}>
      <header style={S.header}>
        <h1 className="module-title-main">Résumé de cours — Développement back-end</h1>
        <p style={{ maxWidth: '860px', margin: '0.5rem auto 0', color: 'var(--text-muted, #64748b)' }}>
          Révision Laravel pour l'examen&nbsp;: commandes Artisan &amp; Composer, migrations, Eloquent,
          factories, seeders, controllers, requests, middleware, routes et Blade.
        </p>
      </header>

      <nav style={S.tabs} aria-label="Sections">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            style={S.tab(activeTab === id)}
            onClick={() => setActiveTab(id)}
            aria-current={activeTab === id ? 'true' : undefined}
          >
            {label}
          </button>
        ))}
      </nav>

      <ActivePanel />
    </div>
  );
};

export default BackEndDev;