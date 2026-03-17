// ดึงข้อมูล 2 ลิงก์
async function getData() {
  const [ipRes, postsRes] = await Promise.all([
    fetch("https://dummyjson.com/ip", { cache: "no-store" }),
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5"), 
  ]);

  return {
    ipData: await ipRes.json(),
    posts: await postsRes.json(),
  };
}

export default async function FetchPage() {
  const { ipData, posts } = await getData();

  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans">
      <div className="max-w-3xl mx-auto space-y-8">
        
        <h1 className="text-4xl font-black text-center text-gray-800">Homework Task 2</h1>
        <p className="text-center text-gray-500 mb-8">SYS-105: Server Component Fetching</p>

        {/* กล่องโชว์ IP */}
        <div className="bg-gray-900 rounded-3xl p-8 shadow-xl text-white">
          <h2 className="text-xl font-bold mb-2 flex items-center gap-2">🌐 IP Address</h2>
          <p className="text-gray-400 text-sm mb-4">https://dummyjson.com/ip</p>
          <div className="bg-black/40 p-4 rounded-xl font-mono text-3xl text-green-400 text-center">
            {ipData.ip}
          </div>
        </div>

        {/* กล่องโชว์ Posts */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">📄 Latest 5 Posts</h2>
          <p className="text-gray-500 text-sm mb-6">https://jsonplaceholder.typicode.com/posts</p>
          
          <div className="space-y-4">
            {posts.map((post: any) => (
              <div key={post.id} className="p-5 rounded-2xl bg-gray-50 border border-gray-200 hover:shadow-md transition-shadow">
                <h3 className="font-bold text-gray-800 text-lg capitalize mb-2">
                  <span className="text-blue-500 mr-2">#{post.id}</span>
                  {post.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{post.body}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}