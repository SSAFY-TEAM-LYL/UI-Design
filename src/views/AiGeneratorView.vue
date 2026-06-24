<script setup>
import { computed, ref } from 'vue'

const defaultForm = {
  algoType: '',
  difficulty: '',
  style: '',
  testCases: 10,
  timeLimit: 1000,
  memoryLimit: 256,
  prompt: '',
}

const generatedSchema = {
  title: 'Island Path Finder',
  algorithm_type: 'DFS/BFS',
  difficulty: 'Medium',
  description: 'N x M 격자에서 상하좌우로 연결된 섬의 개수를 구하는 문제입니다.',
  input_format: '첫 줄에 N과 M, 이후 N개의 줄에 M개의 정수',
  output_format: '섬의 개수를 출력',
  constraints: ['1 <= N, M <= 100', '각 칸은 0 또는 1'],
  sample_test_cases: [{ input: '3 3\\n1 1 0\\n0 1 0\\n0 0 1', output: '2' }],
  hidden_test_cases: 15,
}

const algoTypes = ['Implementation', 'Sorting', 'BFS', 'DFS', 'DP', 'Graph', 'Dijkstra', 'MST']
const difficulties = ['Easy', 'Medium', 'Hard']
const styles = ['Story-based', 'Mathematical', 'Data Structure-focused', 'Real-world Scenario']

const form = ref({ ...defaultForm })
const generated = ref(false)
const generating = ref(false)

const schema = computed(() => {
  if (!generated.value) {
    return {
      title: '',
      algorithm_type: form.value.algoType,
      difficulty: form.value.difficulty,
      style: form.value.style,
      test_case_count: form.value.testCases,
      prompt: form.value.prompt,
    }
  }
  return generatedSchema
})

const canGenerate = computed(() => form.value.algoType && form.value.difficulty)

const updateForm = (key, value) => {
  form.value = { ...form.value, [key]: value }
  generated.value = false
}

const generateProblem = () => {
  if (!canGenerate.value || generating.value) return
  generating.value = true
  window.setTimeout(() => {
    generating.value = false
    generated.value = true
  }, 700)
}

const resetForm = () => {
  form.value = { ...defaultForm }
  generated.value = false
  generating.value = false
}
</script>

<template>
  <section class="feature-page">
    <header class="feature-hero panel">
      <div>
        <span class="eyebrow">■ AI GENERATOR</span>
        <h2>문제 생성 콘솔</h2>
        <p>LangGraph 기반 생성 파이프라인 후보 UI입니다. 현재 Main에는 생성 API가 없어 schema mock으로 동작합니다.</p>
      </div>
      <div class="hero-stats">
        <div class="mini-stat"><strong>8</strong><span>ALGO</span></div>
        <div class="mini-stat"><strong>3</strong><span>LEVELS</span></div>
        <div class="mini-stat"><strong>{{ generated ? 'DONE' : 'READY' }}</strong><span>STATE</span></div>
      </div>
    </header>

    <div class="generator-layout">
      <section class="panel form">
        <div class="settings-section-title">
          <span class="eyebrow">■ GENERATE SETUP</span>
          <h3>생성 설정</h3>
        </div>

        <div class="form-field">
          <label for="algo-type">Algorithm Type</label>
          <select id="algo-type" :value="form.algoType" @change="updateForm('algoType', $event.target.value)">
            <option value="">선택</option>
            <option v-for="item in algoTypes" :key="item" :value="item">{{ item }}</option>
          </select>
        </div>

        <div class="form-field">
          <label for="difficulty">Target Difficulty</label>
          <select id="difficulty" :value="form.difficulty" @change="updateForm('difficulty', $event.target.value)">
            <option value="">선택</option>
            <option v-for="item in difficulties" :key="item" :value="item">{{ item }}</option>
          </select>
        </div>

        <div class="form-field">
          <label for="style">Problem Style</label>
          <select id="style" :value="form.style" @change="updateForm('style', $event.target.value)">
            <option value="">선택</option>
            <option v-for="item in styles" :key="item" :value="item">{{ item }}</option>
          </select>
        </div>

        <div class="grid cols-3">
          <div class="form-field">
            <label for="test-cases">TC</label>
            <input id="test-cases" type="number" :value="form.testCases" @input="updateForm('testCases', Number($event.target.value))" />
          </div>
          <div class="form-field">
            <label for="time-limit">TIME</label>
            <input id="time-limit" type="number" :value="form.timeLimit" @input="updateForm('timeLimit', Number($event.target.value))" />
          </div>
          <div class="form-field">
            <label for="memory-limit">MEM</label>
            <input id="memory-limit" type="number" :value="form.memoryLimit" @input="updateForm('memoryLimit', Number($event.target.value))" />
          </div>
        </div>

        <div class="form-field">
          <label for="prompt">Additional Prompt</label>
          <textarea
            id="prompt"
            rows="5"
            :value="form.prompt"
            placeholder="예: 실생활 배달 시나리오로 구성해줘."
            @input="updateForm('prompt', $event.target.value)"
          />
        </div>

        <div class="inline-actions">
          <button type="button" class="btn primary" :disabled="!canGenerate || generating" @click="generateProblem">
            {{ generating ? '생성 중...' : 'Generate' }}
          </button>
          <button type="button" class="btn" @click="resetForm">Reset</button>
        </div>
      </section>

      <section class="schema-window">
        <header>problem_schema.json · {{ generated ? 'generated' : 'draft' }}</header>
        <pre>{{ JSON.stringify(schema, null, 2) }}</pre>
      </section>
    </div>
  </section>
</template>
