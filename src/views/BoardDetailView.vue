<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import {
  createBoardComment,
  deleteBoardComment,
  deleteBoardPost,
  fetchBoardComments,
  fetchBoardPost,
  updateBoardComment,
  updateBoardPost,
} from '@/api/board'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const post = ref(null)
const comments = ref([])
const loading = ref(true)
const errorMessage = ref('')
const actionError = ref('')

const isEditingPost = ref(false)
const editTitle = ref('')
const editContent = ref('')
const postSaving = ref(false)

const commentContent = ref('')
const commentSubmitting = ref(false)
const commentError = ref('')
const editingCommentId = ref(null)
const editingCommentContent = ref('')
const commentActionId = ref(null)

const postId = computed(() => route.params.id)
const listTo = computed(() => ({
  name: 'board',
  query: post.value?.category ? { category: post.value.category } : {},
}))
const isPostAuthor = computed(() => {
  return post.value && auth.user && Number(post.value.authorId) === Number(auth.user.id)
})
const commentLoginTo = computed(() => ({
  name: 'login',
  query: { redirect: route.fullPath },
}))

const isCommentAuthor = (comment) => {
  return auth.user && Number(comment.authorId) === Number(auth.user.id)
}

const categoryLabel = (category) => {
  const labels = { NOTICE: '공지', FREE: '자유', QUESTION: '질문' }
  return labels[category] || category
}

const loadComments = async () => {
  const response = await fetchBoardComments(postId.value, { size: 20 })
  comments.value = response.items || []
}

const loadPost = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    post.value = await fetchBoardPost(postId.value)
    await loadComments()
  } catch (error) {
    post.value = null
    errorMessage.value = error.response?.data?.message || '게시글을 불러오지 못했습니다.'
  } finally {
    loading.value = false
  }
}

const startPostEdit = () => {
  actionError.value = ''
  editTitle.value = post.value.title
  editContent.value = post.value.content
  isEditingPost.value = true
}

const submitPostEdit = async () => {
  const title = editTitle.value.trim()
  const content = editContent.value.trim()
  if (!title || !content) {
    actionError.value = '제목과 내용을 모두 입력해주세요.'
    return
  }

  postSaving.value = true
  actionError.value = ''
  try {
    post.value = await updateBoardPost(post.value.id, { category: post.value.category, title, content })
    isEditingPost.value = false
  } catch (error) {
    actionError.value = error.response?.data?.message || '게시글 수정에 실패했습니다.'
  } finally {
    postSaving.value = false
  }
}

const removePost = async () => {
  actionError.value = ''
  try {
    await deleteBoardPost(post.value.id)
    router.push('/board')
  } catch (error) {
    actionError.value = error.response?.data?.message || '게시글 삭제에 실패했습니다.'
  }
}

const submitComment = async () => {
  const content = commentContent.value.trim()
  if (!content) {
    commentError.value = '댓글 내용을 입력해주세요.'
    return
  }

  commentSubmitting.value = true
  commentError.value = ''
  try {
    const created = await createBoardComment(post.value.id, { content })
    comments.value = [...comments.value, created]
    post.value = { ...post.value, comments: (post.value.comments || 0) + 1 }
    commentContent.value = ''
  } catch (error) {
    commentError.value = error.response?.data?.message || '댓글 작성에 실패했습니다.'
  } finally {
    commentSubmitting.value = false
  }
}

const startCommentEdit = (comment) => {
  commentError.value = ''
  editingCommentId.value = comment.id
  editingCommentContent.value = comment.content
}

const submitCommentEdit = async (comment) => {
  const content = editingCommentContent.value.trim()
  if (!content) {
    commentError.value = '댓글 내용을 입력해주세요.'
    return
  }

  commentActionId.value = comment.id
  commentError.value = ''
  try {
    const updated = await updateBoardComment(comment.id, { content })
    comments.value = comments.value.map((item) => (item.id === updated.id ? updated : item))
    editingCommentId.value = null
    editingCommentContent.value = ''
  } catch (error) {
    commentError.value = error.response?.data?.message || '댓글 수정에 실패했습니다.'
  } finally {
    commentActionId.value = null
  }
}

const removeComment = async (comment) => {
  commentActionId.value = comment.id
  commentError.value = ''
  try {
    await deleteBoardComment(comment.id)
    comments.value = comments.value.filter((item) => item.id !== comment.id)
    post.value = { ...post.value, comments: Math.max((post.value.comments || 1) - 1, 0) }
  } catch (error) {
    commentError.value = error.response?.data?.message || '댓글 삭제에 실패했습니다.'
  } finally {
    commentActionId.value = null
  }
}

onMounted(loadPost)
</script>

<template>
  <section class="panel statement">
    <RouterLink :to="listTo" class="back-link">게시판으로</RouterLink>

    <div v-if="loading" class="message">게시글을 불러오는 중입니다.</div>
    <div v-else-if="errorMessage" class="message error">{{ errorMessage }}</div>

    <article v-else-if="post">
      <header class="detail-header">
        <div>
          <span class="pill">{{ post.categoryLabel || categoryLabel(post.category) }}</span>
          <h2>{{ post.title }}</h2>
          <p class="muted">{{ post.author }} · {{ post.date }} · 조회 {{ post.views || 0 }}</p>
        </div>
        <div v-if="isPostAuthor" class="inline-actions">
          <button type="button" class="btn" @click="startPostEdit">수정</button>
          <button type="button" class="btn danger" @click="removePost">삭제</button>
        </div>
      </header>

      <form v-if="isEditingPost" class="form edit-form" @submit.prevent="submitPostEdit">
        <div class="form-field">
          <label for="edit-title">제목</label>
          <input id="edit-title" v-model="editTitle" type="text" />
        </div>
        <div class="form-field">
          <label for="edit-content">내용</label>
          <textarea id="edit-content" v-model="editContent" rows="8" />
        </div>
        <p v-if="actionError" class="message error">{{ actionError }}</p>
        <div class="inline-actions">
          <button type="submit" class="btn primary" :disabled="postSaving">
            {{ postSaving ? '저장 중' : '저장' }}
          </button>
          <button type="button" class="btn" @click="isEditingPost = false">취소</button>
        </div>
      </form>

      <section v-else class="statement-section">
        <p class="pre-line">{{ post.content }}</p>
      </section>

      <section class="statement-section">
        <div class="page-head compact-head">
          <div>
            <span class="eyebrow">Comments</span>
            <h3>댓글 {{ post.comments || comments.length }}</h3>
          </div>
        </div>

        <form v-if="auth.isLoggedIn" class="form comment-form" @submit.prevent="submitComment">
          <div class="form-field">
            <label for="comment-content">댓글 작성</label>
            <textarea id="comment-content" v-model="commentContent" rows="3" />
          </div>
          <p v-if="commentError" class="message error">{{ commentError }}</p>
          <button type="submit" class="btn primary" :disabled="commentSubmitting">
            {{ commentSubmitting ? '등록 중' : '댓글 등록' }}
          </button>
        </form>
        <RouterLink v-else :to="commentLoginTo" class="message">로그인 후 댓글을 작성할 수 있습니다.</RouterLink>

        <div class="comment-list">
          <article v-for="comment in comments" :key="comment.id" class="comment">
            <header>
              <strong>{{ comment.author }}</strong>
              <span class="muted">{{ comment.date }}</span>
            </header>

            <form v-if="editingCommentId === comment.id" class="form" @submit.prevent="submitCommentEdit(comment)">
              <textarea v-model="editingCommentContent" rows="3" />
              <div class="inline-actions">
                <button type="submit" class="btn primary" :disabled="commentActionId === comment.id">저장</button>
                <button type="button" class="btn" @click="editingCommentId = null">취소</button>
              </div>
            </form>

            <template v-else>
              <p class="pre-line">{{ comment.content }}</p>
              <div v-if="isCommentAuthor(comment)" class="inline-actions">
                <button type="button" class="btn" @click="startCommentEdit(comment)">수정</button>
                <button
                  type="button"
                  class="btn danger"
                  :disabled="commentActionId === comment.id"
                  @click="removeComment(comment)"
                >
                  삭제
                </button>
              </div>
            </template>
          </article>
        </div>
      </section>
    </article>
  </section>
</template>
