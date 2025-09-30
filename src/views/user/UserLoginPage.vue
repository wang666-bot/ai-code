<template>
  <div class="userLoginPage">
    <h2 class="title">AI应用生成</h2>
    <div class="desc">不写代码，生成应用</div>
    <div class="login-form">
      <el-form ref="ruleFormRef" style="max-width: 500px" :model="ruleForm"  :rules="rules"
        label-width="auto" class="ruleForm">
        <el-form-item label="用户名" prop="checkAccount">
          <el-input v-model="ruleForm.checkAccount" type="account"  />
        </el-form-item>
        <el-form-item label="密码" prop="checkPass">
          <el-input v-model="ruleForm.checkPass" type="password" />
        </el-form-item>
        <div class="register">
          没有帐号？
          <RouterLink to="/user/register">注册</RouterLink>
        </div>
        <el-form-item label=" " style="width: 100%; text-align: center; margin: 0 auto;">
          <div class="btn-group" style="display: flex; justify-content: center; width: 100%">
            <el-button type="primary" @click="submitForm()" style="width: 100%;">登录</el-button>
          </div>
        </el-form-item>
      </el-form>
    </div>

  </div>
</template>

<script lang="ts">
import { reactive, ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { defineComponent } from 'vue'
import { getUser } from '../../api/common'

export default defineComponent({
  setup() {
    const ruleFormRef = ref<FormInstance>()

    const validatePass = (rule: any, value: any, callback: any) => {
      if (value === '') {
        callback(new Error('请输入密码'))
      }
    }
    const validateAccount = (rule: any, value: any, callback: any) => {
      if (value === '') {
        callback(new Error('请输入用户名'))
      }
    }

    const ruleForm = reactive({
      checkPass: '',
      checkAccount: '',
    })

    const rules = reactive<FormRules<typeof ruleForm>>({
      checkAccount: [{ validator: validateAccount, trigger: 'blur' }],
      checkPass: [{ validator: validatePass, trigger: 'blur' }],
    })

    const submitForm = () => {

          getUser(ruleForm).then(res =>{
            
              console.log(res)
            
          })
          
    }

    return {
      ruleFormRef,
      ruleForm,
      rules,
      submitForm,
    }

  },
})

</script>

<style scoped lang="scss">
.userLoginPage {
  height: 100%;
  /* 确保占满整个视口高度 */
  display: flex;
  flex-direction: column;
  /* 垂直排列子元素 */
  align-items: center;
  /* 水平居中 */
  background: #f5f7fa;
  /* 添加浅色背景 */
  padding-top: 80px;

  .title {
    font-size: 24px;
    margin-bottom: 8px;
    color: #303133;
    /* Element Plus 主文本色 */
  }

  .desc {
    color: #909399;
    /* Element Plus 次要文本色 */
    margin-bottom: 30px;
  }

  .login-form {
    width: 100%;
    max-width: 600px;
    /* 限制表单最大宽度 */
    padding: 0 20px;
    /* 移动端留白 */
  }

  .btn-group {
    display: flex;
    justify-content: center;
  }

  .register {
    margin-bottom: 16px;
    color: #bbb;
    font-size: 13px;
    text-align: right;
  }

}
</style>