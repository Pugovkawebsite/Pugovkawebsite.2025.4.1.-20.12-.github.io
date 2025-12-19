<template>
<div class="travalizer__container">
    <div class="travalizer__login-container">
        <div class="travalizer__login">
            <div class="travalizer__logo__blok__wrapper">
            <div class="travalizer__logo__blok">
                <img class="travalizer__logo__blok__img" src="../img/Logo.svg">
                <img class="travalizer__logo__blok__img__white" src="../img/Logo_white.svg">
                <div class="travalizer__logo__name">Travalizer</div>
            </div>
            </div>
            <div class="travalizer__logo__blok__wrapper__zero">
            </div>
            <div class="travalizer__logo__main">
                <div class="travalizer__logo__description">
                    <div class="travalizer__logo__description-main">
                        Artificial Intelligence giving you <br> travel recommendations
                    </div>
                    <div class="travalizer__logo__description-text">
                        Welcome Back, Please login to your account
                    </div>
                </div>
                <div class="travalizer__logo__form">
                    <form>
                        <div>
                            <label class="travalizer__form__label">Email</label>
                            <input class="travalizer__form__input" type="email" name="email" placeholder="robert.langster@gmail.com">
                        </div>
                        <div>
                            <label class="travalizer__form__label">Password</label>
                            <div class="travalizer__form__input-wrap">
                                <input class="travalizer__form__input" type="password" name="password" placeholder="&#9679; &#9679; &#9679; &#9679; &#9679; &#9679; &#9679; &#9679;">
                                <img class="travalizer__form__input__img" src="../img/eye.svg">
                            </div>
                        </div>
                        <div class="travalizer__form__remember">
                            <div class="travalizer__form__remember__yes">
                                <input class="travalizer__form__remember__checkbox" type="checkbox" id="checkbox1">
                                <label class="travalizer__form__remember__label" for="checkbox1">Remember me</label>
                            </div>
                            <div class="travalizer__form__remember__no">Forgot password?
                            </div>
                        </div>
                        <div class="travalizer__form__button">
                            <button class="travalizer__button__login">Login</button>
                            <router-link class="travalizer__button__registration" to="/signup">Sign Up</router-link>
                            
                        </div>
                        
                    </form>
                    
                </div>

            </div>
            <div class="travalizer__form__link">
                <div class="travalizer__form__link__text">Or, login with</div>
                <div class="travalizer__form__link__block">
                    <a class="travalizer__form__link__elem" href="#">Facebook</a>
                    <a class="travalizer__form__link__elem" href="#">Linked In</a>
                    <a class="travalizer__form__link__elem" href="#">Google</a>
                </div>
            </div>
        </div>
        <div class="travalizer__login-img">
            <img src="../img/main.png" class="travalizer__login-img__main">
        </div>
    </div>
</div>
</template>


<script>
</script>
<style>
.travalizer__container {
    background: #355b3e;
    width: 100vw;
    height: 969px;
    display: flex;
    justify-content: center;
    align-items: center;
}
#app {
    display: flex;
    justify-content: center;
    align-items: center;
}
.travalizer__logo__blok__img__white {
    display: none;
}
.travalizer__login-container {
    border-radius: 24px;
    width: 1296px;
    height: 714px;
    box-shadow: 0 72px 80px -48px #223a28;
    background: #fff;
    display: flex;
    justify-content: start;
}
.travalizer__login-img {
    border-radius: 0 24px 24px 0;
    width: 746px;
    height: 714px;
    background: #f5dbc4;
    display: flex;
    justify-content: center;
    align-items: center;
}
.travalizer__login {
    width: 550px;
    height: 714px;
    padding: 40px 64px 66px 64px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
.travalizer__logo__blok {
    width: 216px;
    height: 48px;
    display: flex;
    justify-content: space-between;
}
.travalizer__logo__form {
    margin-top: 32px;
    
}
form {
    height: 296px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
.travalizer__logo__name {
    font-weight: 600;
    font-size: 32px;
    line-height: 100%;
    color: #355b3e;
    padding-top: 5px;
}
.travalizer__logo__description-main {
    font-weight: 600;
    font-size: 24px;
    line-height: 150%;
    color: #355b3e;
}
.travalizer__logo__description {
    height: 104px;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
.travalizer__logo__description-text {
    font-weight: 400;
    font-size: 16px;
    line-height: 100%;
    color: #58745e;
}
.travalizer__form__label {
    font-weight: 600;
    font-size: 16px;
    line-height: 100%;
    color: #355b3e;
}
.travalizer__form__input {
    border: 1px solid #b8d6bf;
    border-radius: 8px;
    padding: 16px;
    width: 422px;
    height: 56px;
    background: #fff;
    font-weight: 400;
    font-size: 16px;
    line-height: 150%;
    color: #355b3e;
    margin-top: 8px;
}
.travalizer__form__input::placeholder {
    font-weight: 400;
    font-size: 16px;
    line-height: 150%;
    color: #355b3e;
    margin-top: 8px;
}
.travalizer__form__input-wrap {
    position: relative;
}
.travalizer__form__input__img {
    position: absolute;
    right: 18px;
    top: 22px;
}
.travalizer__form__remember {
    width: 100%;
    height: 16px;
    display: flex;
    justify-content: space-between;
}
.travalizer__form__remember__no {
    font-weight: 400;
    font-size: 16px;
    line-height: 100%;
    text-decoration: underline;
    text-decoration-skip-ink: none;
    text-align: right;
    color: #355b3e;
}
.travalizer__form__remember__label {
    font-weight: 400;
    font-size: 16px;
    line-height: 100%;
    color: #355b3e;
    margin-left: 8px;
}
.travalizer__form__button {
    width: 100%;
    display: flex;
    justify-content: space-between;
}
.travalizer__button__login {
    border-radius: 8px;
    padding: 16px;
    width: 199px;
    height: 48px;
    background: #029664;
    font-weight: 600;
    font-size: 16px;
    line-height: 100%;
    text-align: center;
    color: #fff;
    border: none;
}
.travalizer__button__registration {
    border: 1px solid #029664;
    border-radius: 8px;
    padding: 16px;
    width: 199px;
    height: 48px;
    font-weight: 600;
    font-size: 16px;
    line-height: 100%;
    text-align: center;
    color: #029664;
    background-color: white;
    text-decoration: none;
}
.travalizer__form__link {
    width: 372px;
    height: 16px;
    display: flex;
    justify-content: space-between;
}
.travalizer__form__link__text {
    font-weight: 400;
    font-size: 16px;
    line-height: 100%;
    color: #58745e;
}
.travalizer__form__link__elem {
    font-weight: 500;
    font-size: 16px;
    line-height: 100%;
    color: #355b3e;
    text-decoration: none;
}
#checkbox1 {
    width: 16px;
    height: 16px;
    accent-color: #029664;
    border: 1px solid #029664;
}
.travalizer__form__link__block {
    display: flex;
    justify-content: space-between;
    width: 65%;
}
@media (max-width: 1399px) {
.travalizer__login-container {
    width: 1000px;
}
.travalizer__login-img {
    width: 496px;
}
.travalizer__login-img__main {
    max-width: 430px;
}
}
@media (max-width: 1199px) {
.travalizer__login-container {
    width: 900px;
    height: 690px;
}
.travalizer__login-img {
    width: 546px;
    height: 690px;
}
.travalizer__login-img__main {
    width: 80%;
}
.travalizer__login {
    width: 500px;
    padding: 40px 40px 66px 40px;
    height: 690px;
}
}
@media (max-width: 987px) {
    .travalizer__login-container {
        width: 690px;
        height: 640px;
    }
    .travalizer__login {
        width: 370px;
        height: 640px;
        padding: 30px 25px 30px 25px;
    }
    .travalizer__form__input {
        width: 320px;
        height: 46px;
    }
    .travalizer__logo__description-main {
        font-size: 20px;
        line-height: 140%;
    }
    .travalizer__form__input::placeholder {
        font-size: 14px;
    }
    .travalizer__logo__description-text {
        font-size: 14px;
    }
    .travalizer__logo__description-text {
        font-size: 14px;
    }
    .travalizer__form__remember__no {
        font-size: 14px;
    }
    .travalizer__form__remember__label {
        font-size: 14px;
        padding-bottom: 2px;
    }
    .travalizer__button__login {
        width: 135px;
        font-size: 15px;
    }
    .travalizer__button__registration {
        width: 135px;
        font-size: 15px;
    }
    .travalizer__form__link {
        width: 320px;
    }
    .travalizer__login-img {
        height: 640px;
    }
}
@media (max-width: 767px) {
    .travalizer__login-container {
        width: 490px;
    }
    .travalizer__login {
        width: 310px;
        padding: 25px 20px 30px 20px;
    }
    .travalizer__logo__description-main {
        font-size: 18px;
    }
    .travalizer__form__input {
        width: 260px;
        height: 40px;
    }
    .travalizer__form__input__img {
        top: 15px;
    }
    .travalizer__logo__blok__img {
        width: 40px;
        height: 40px;
    }
    .travalizer__logo__name {
        font-size: 30px;
    }
    .travalizer__form__link {
        width: 270px;
    }
    .travalizer__form__link__text {
        font-size: 14px;
    }
    .travalizer__form__label {
        font-size: 14px;
    }
    .travalizer__form__link__elem {
        font-size: 14px;
    }
    .travalizer__button__login {
        width: 115px;
        font-size: 14px;
    }
    .travalizer__button__registration {
        width: 115px;
        font-size: 14px;
    }
    .travalizer__login-img__main {
        width: 89%;
    }
}
@media (max-width: 575px) {
    .travalizer__login-container {
        flex-direction: column;
        position: relative;
        width: 440px;
        height: 926px;
    }
    .travalizer__login-img {
        position: absolute;
        width: 100%;
        height: 220px;
        top: 112px;
        border-radius: 0;
    }
    .travalizer__login-img__main {
        width: 230px;
        height: 155px;
    }
    .travalizer__login {
        width: 440px;
        padding: 32px 24px 30px 24px;
        justify-content: flex-start;
    }
    .travalizer__logo__blok {
        margin: 0 auto;
        height: 80px;
        margin-bottom: 220px;
    }
    .travalizer__logo__blok__img {
        width: 48px;
        height: 48px;
    }
    .travalizer__logo__name {
        font-size: 32px;
    }
    .travalizer__logo__description-main {
        font-weight: 600;
        font-size: 20px;
        line-height: 150%;
        margin-top: 32px;
    }
    .travalizer__logo__description-text {
        font-weight: 400;
        font-size: 16px;
        margin-top: 16px;
    }
    .travalizer__button__login {
        width: 178px;
        height: 48px;
        font-weight: 600;
        font-size: 16px;
    }
    .travalizer__button__registration {
        width: 178px;
        height: 48px;
        font-weight: 600;
        font-size: 16px;
    }
    .travalizer__form__input {
        padding: 16px;
        width: 380px;
        height: 56px;
        margin: 0px;
    }
    .travalizer__form__input__img {
        right: 16px;
        top: 16px;
        
    }
    .travalizer__form__input-wrap {
        display: inline-block;
    }
    .travalizer__form__input::placeholder {
        font-weight: 400;
        font-size: 16px;
        line-height: 150%;
    }
    .travalizer__form__label {
        font-weight: 600;
        font-size: 16px;
        display: inline-block;
        margin-bottom: 8px;
    }
    .travalizer__logo__description {
        height: 124px;
    }
    .travalizer__logo__form {
        height: 296px;
    }
    .travalizer__form__remember__label {
        font-size: 16px;
    }
    .travalizer__form__remember__no {
        font-size: 16px;
    }
    .travalizer__form__link {
        height: 64px;
        width: 100%;
        display: inline-block;
        margin-top: 40px;
    }
    .travalizer__form__link__elem {
        font-weight: 500;
        font-size: 14px;
    }
    .travalizer__form__link__text {
        text-align: center;
    }
    .travalizer__form__link__block {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-right: 25px;
        padding-left: 25px;
        height: 38px;
        width: 100%;
    }
    .travalizer__login {
        height: 926px;
    }
    .travalizer__logo__blok__wrapper {
        width: 100%;
        position: absolute;
        border-radius: 24px;
        background: #355b3e;
        top: 0;
        left: 0;
    }
    .travalizer__logo__blok__wrapper__zero {
        height: 300px;
    }
   .travalizer__container {
        background: white;
    }
    .travalizer__logo__name {
        font-weight: 600;
        font-size: 32px;
        line-height: 100%;
        color: #fff;
        margin-top: 32px;
    }
    .travalizer__logo__blok__img {
        color: #fff;
    }
    .travalizer__logo__blok__img__white {
        display: block;
        with: 40px;
        height: 36px;
        margin-top: 32px;
    }
    .travalizer__logo__blok__img {
        display: none;
    }

}
@media (max-width: 459px) {
    .travalizer__login {
        width: 300px;
        padding: 32px 18px 30px 18px;
    }
    .travalizer__login-container {
        width: 300px;
    }
    .travalizer__form__input {
        padding: 14px;
        width: 264px;
        height: 46px;
    }
    .travalizer__form__input__img {
        right: 12px;
        top: 10px;
    }
    .travalizer__form__input::placeholder {
        font-size: 14px;
    }
    .travalizer__form__label {
        font-size: 14px;
    }
    .travalizer__logo__description-main {
        font-size: 18px;
    }
    .travalizer__logo__description-text {
        font-size: 14px;
    }
    .travalizer__button__login {
        width: 120px;
        font-size: 14px;
    }
    .travalizer__button__registration {
        width: 120px;
        font-size: 14px;
    }
    .travalizer__form__remember__label {
        font-size: 14px;
    }
    .travalizer__form__remember__no {
        font-size: 14px;
    }
    .travalizer__logo__name {
        font-size: 28px;
    }
    .travalizer__logo__blok {
        width: 180px;
    }
}

</style>