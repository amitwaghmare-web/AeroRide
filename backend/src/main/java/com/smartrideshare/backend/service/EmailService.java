package com.smartrideshare.backend.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Async
    public void sendRegistrationEmail(String toEmail, String name, String password, String role) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setTo(toEmail);
            helper.setSubject("Welcome to AeroRide - Registration Successful");

            String htmlContent = "<html><body style='font-family: Arial, sans-serif; color: #333;'>" +
                    "<div style='max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;'>"
                    +
                    "<h2 style='color: #2563eb;'>Welcome to AeroRide!</h2>" +
                    "<p>Dear <strong>" + name + "</strong>,</p>" +
                    "<p>Your registration as a <strong>" + role + "</strong> has been successfully completed.</p>" +
                    "<div style='background-color: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;'>" +
                    "<p style='margin: 5px 0;'><strong>Username (Email):</strong> " + toEmail + "</p>" +
                    "<p style='margin: 5px 0;'><strong>Password:</strong> " + password + "</p>" +
                    "</div>" +
                    "<p>You can now log in to your account and start using our premium features.</p>" +
                    "<p>Best regards,<br><strong>The AeroRide Team</strong></p>" +
                    "<hr style='border: none; border-top: 1px solid #eee; margin: 20px 0;'>" +
                    "<p style='font-size: 11px; color: #94a3b8;'>This is an automated message, please do not reply.</p>"
                    +
                    "</div>" +
                    "</body></html>";

            helper.setText(htmlContent, true);
            mailSender.send(message);
        } catch (MessagingException e) {
            System.err.println("Failed to send registration email to " + toEmail + ": " + e.getMessage());
        }
    }

    @Async
    public void sendLoginNotification(String toEmail, String name) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setTo(toEmail);
            helper.setSubject("Security Alert: New Login to Your AeroRide Account");

            String htmlContent = "<html><body style='font-family: Arial, sans-serif; color: #333;'>" +
                    "<div style='max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;'>"
                    +
                    "<h2 style='color: #2563eb;'>Security Notification</h2>" +
                    "<p>Hello <strong>" + name + "</strong>,</p>" +
                    "<p>This is to inform you that a new login was detected for your AeroRide account.</p>" +
                    "<div style='background-color: #f0f9ff; padding: 15px; border-radius: 8px; margin: 20px 0;'>" +
                    "<p style='margin: 5px 0;'><strong>Log In Time:</strong> " + new java.util.Date() + "</p>" +
                    "<p style='margin: 5px 0;'><strong>Platform:</strong> Web Application</p>" +
                    "</div>" +
                    "<p>If this was not you, please contact our support team immediately or reset your password.</p>" +
                    "<p>Stay secure,<br><strong>The AeroRide Team</strong></p>" +
                    "</div>" +
                    "</body></html>";

            helper.setText(htmlContent, true);
            mailSender.send(message);
        } catch (MessagingException e) {
            System.err.println("Failed to send login notification to " + toEmail + ": " + e.getMessage());
        }
    }

    @Async
    public void sendCredentials(String toEmail, String name, String password) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setTo(toEmail);
            helper.setSubject("AeroRide - Account Approved & Login Details");

            String htmlContent = "<html><body style='font-family: Arial, sans-serif; color: #333;'>" +
                    "<div style='max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;'>"
                    +
                    "<h2 style='color: #2563eb;'>Your Account is Approved!</h2>" +
                    "<p>Hi <strong>" + name + "</strong>,</p>" +
                    "<p>Great news! Your AeroRide account has been reviewed and approved by our administrative team.</p>"
                    +
                    "<p>Please use the temporary credentials below to access your account for the first time:</p>" +
                    "<div style='background-color: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;'>" +
                    "<p style='margin: 5px 0;'><strong>Username:</strong> " + toEmail + "</p>" +
                    "<p style='margin: 5px 0;'><strong>Temporary Password:</strong> " + password + "</p>" +
                    "</div>" +
                    "<p style='color: #ef4444; font-weight: bold;'>Note: You will be asked to set a new password upon your first login for security reasons.</p>"
                    +
                    "<p>See you on the road,<br><strong>The AeroRide Team</strong></p>" +
                    "</div>" +
                    "</body></html>";

            helper.setText(htmlContent, true);
            mailSender.send(message);
        } catch (MessagingException e) {
            System.err.println("Failed to send credentials email to " + toEmail + ": " + e.getMessage());
        }
    }
}
