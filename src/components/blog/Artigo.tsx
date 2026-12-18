import "./post.css";
import { dataPost, type Post } from "@/lib/blog";

// O conteúdo foi limpo com sanitize-html quando a equipe salvou o post.
export function Artigo({ post, topo }: { post: Post & { minutos: number }; topo?: React.ReactNode }) {
  return (
    <article className="artigo">
      {topo}
      <div className="artigo__meta">
        {post.publicado_em && <time dateTime={new Date(post.publicado_em).toISOString()}>{dataPost.format(post.publicado_em)}</time>}
        <span>{post.minutos} min de leitura</span>
        {post.autor && <span>por {post.autor.split(" ")[0]}</span>}
      </div>
      <h1 className="artigo__titulo">{post.titulo}</h1>
      {post.resumo && <p className="artigo__resumo">{post.resumo}</p>}
      {post.capa && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="artigo__capa" src={post.capa} alt="" />
      )}
      <div className="post-corpo" dangerouslySetInnerHTML={{ __html: post.conteudo }} />
    </article>
  );
}
