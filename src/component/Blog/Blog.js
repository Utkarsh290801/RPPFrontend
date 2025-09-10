import * as React from 'react';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import CKEditorInspector from '@ckeditor/ckeditor5-inspector';


const BlogPostEditor = () => {
  const [editorData, setEditorData] = React.useState('');

  const handleEditorDataChange = (event, editor) => {
    const data = editor.getData();
    setEditorData(data);
  };

  const handleSave = () => {
    // Send the editorData content to your server for storage
    console.log('Saved content:', editorData);
    // You can make an API call to save the blog post to your backend.
  };

  return (
    <div className="blog-post-editor">
      <h2>Create a New Blog Post</h2>
      <CKEditor
        editor={ClassicEditor}
        data={editorData}
        onChange={handleEditorDataChange}
      />
      <button className="btn btn-primary" onClick={handleSave}>Save Blog Post</button>
    </div>
  );
};

export default BlogPostEditor;
