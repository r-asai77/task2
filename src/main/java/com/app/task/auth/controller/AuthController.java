package com.app.task.auth.controller;

import com.app.task.user.dto.UserRegisterForm;
import com.app.task.user.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
@RequiredArgsConstructor
public class AuthController {

    private final UserService userService;

    @GetMapping("/login")
    public String loginForm() {
        return "auth/login";
    }

    @GetMapping("/register")
    public String registerForm(Model model) {
        model.addAttribute("form", new UserRegisterForm());
        return "auth/register";
    }

    @PostMapping("/register")
    public String register(
            @Valid @ModelAttribute("form") UserRegisterForm form,
            BindingResult result,
            RedirectAttributes redirectAttributes
    ) {
        if (!form.getPassword().equals(form.getConfirmPassword())) {
            result.rejectValue("confirmPassword", "error.confirmPassword", "パスワードが一致しません");
        }
        if (userService.existsByLoginId(form.getLoginId())) {
            result.rejectValue("loginId", "error.loginId", "このログインIDはすでに使用されています");
        }
        if (userService.existsByEmail(form.getEmail())) {
            result.rejectValue("email", "error.email", "このメールアドレスはすでに使用されています");
        }
        if (result.hasErrors()) {
            return "auth/register";
        }

        userService.register(form);
        redirectAttributes.addFlashAttribute("successMessage", "登録が完了しました。ログインしてください。");
        return "redirect:/login";
    }
}
