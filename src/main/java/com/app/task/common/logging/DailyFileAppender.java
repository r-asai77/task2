package com.app.task.common.logging;

import ch.qos.logback.core.AppenderBase;
import ch.qos.logback.core.Layout;
import ch.qos.logback.classic.spi.ILoggingEvent;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStreamWriter;
import java.io.PrintWriter;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

public class DailyFileAppender extends AppenderBase<ILoggingEvent> {

    private static final DateTimeFormatter DATE_FMT = DateTimeFormatter.ofPattern("yyyyMMdd");

    private Layout<ILoggingEvent> layout;
    private String logDir;
    private String suffix;

    private LocalDate currentDate;
    private PrintWriter writer;

    public void setLayout(Layout<ILoggingEvent> layout) { this.layout = layout; }
    public void setLogDir(String logDir) { this.logDir = logDir; }
    public void setSuffix(String suffix) { this.suffix = suffix; }

    @Override
    public void start() {
        if (layout == null) {
            addError("layout が設定されていません");
            return;
        }
        layout.setContext(getContext());
        layout.start();
        try {
            rotate(LocalDate.now());
            super.start();
        } catch (IOException e) {
            addError("ログファイルを開けませんでした", e);
        }
    }

    @Override
    protected synchronized void append(ILoggingEvent event) {
        LocalDate today = LocalDate.now();
        if (!today.equals(currentDate)) {
            try {
                closeWriter();
                rotate(today);
            } catch (IOException e) {
                addError("ログファイルのローテーションに失敗しました", e);
                return;
            }
        }
        writer.print(layout.doLayout(event));
        writer.flush();
    }

    private void rotate(LocalDate date) throws IOException {
        currentDate = date;
        File dir = new File(logDir);
        if (!dir.exists()) dir.mkdirs();
        String fileName = date.format(DATE_FMT) + "_" + suffix;
        File file = new File(dir, fileName);
        writer = new PrintWriter(new OutputStreamWriter(
                new FileOutputStream(file, true), StandardCharsets.UTF_8));
    }

    private void closeWriter() {
        if (writer != null) {
            writer.close();
            writer = null;
        }
    }

    @Override
    public void stop() {
        closeWriter();
        super.stop();
    }
}
