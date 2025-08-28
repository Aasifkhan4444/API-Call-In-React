import React from "react";

function PostCard({ id, title, body }) {
  return (
    <tr className="row">
      <td className="id">{id}</td>
      <td className="title">{title}</td>
      <td className="body">{body}</td>
    </tr>
  );
}

export default PostCard;
