import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { notFound, redirect } from "next/navigation";
import { PostEditor } from "@/components/posts/PostEditor";
import { Comments } from "@/components/posts/Comments";
import { Versions } from "@/components/posts/Versions";

export default async function PostDetailPage({ params }: { params: { id: string } }) {
  const session = await auth();
  if (!session?.user?.id) redirect("/signin");

  const post = await prisma.post.findUnique({
    where: { id: params.id },
    include: { campaign: true },
  });
  if (!post) notFound();

  return (
    <main className="mx-auto max-w-5xl p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Post</h1>
        <div className="text-sm text-gray-500">{post.platform} · {post.status}</div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <PostEditor postId={post.id} />
          <Comments postId={post.id} />
        </div>
        <div className="space-y-6">
          <div className="rounded border bg-white p-3">
            <div className="text-sm">Campaign</div>
            <div className="text-sm text-gray-600">{post.campaign?.name ?? "None"}</div>
          </div>
          <Versions postId={post.id} />
        </div>
      </div>
    </main>
  );
}

