-- CreateEnum
CREATE TYPE "TaskState" AS ENUM ('open', 'closed');

-- CreateEnum
CREATE TYPE "TaskStateReason" AS ENUM ('to_do', 'in_progress', 'in_review', 'completed', 'cancelled');

-- CreateEnum
CREATE TYPE "Commentable" AS ENUM ('task', 'phrase');

-- CreateTable
CREATE TABLE "tasks" (
    "id" VARCHAR NOT NULL,
    "workspaceId" VARCHAR NOT NULL,
    "projectId" VARCHAR NOT NULL,
    "revisionId" VARCHAR NOT NULL,
    "parentTaskId" VARCHAR,
    "sourceLanguageId" VARCHAR,
    "state" "TaskState" NOT NULL DEFAULT 'open',
    "stateReason" "TaskStateReason" NOT NULL DEFAULT 'to_do',
    "name" VARCHAR NOT NULL,
    "description" VARCHAR,
    "dueDate" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdBy" VARCHAR NOT NULL,
    "updatedBy" VARCHAR,

    CONSTRAINT "tasks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "assignees_tasks" (
    "taskId" VARCHAR NOT NULL,
    "accountId" VARCHAR NOT NULL,

    CONSTRAINT "assignees_tasks_pkey" PRIMARY KEY ("taskId","accountId")
);

-- CreateTable
CREATE TABLE "target_language_tasks" (
    "taskId" VARCHAR NOT NULL,
    "languageId" VARCHAR NOT NULL,

    CONSTRAINT "target_language_tasks_pkey" PRIMARY KEY ("taskId","languageId")
);

-- CreateTable
CREATE TABLE "phrases_tasks" (
    "taskId" VARCHAR NOT NULL,
    "phraseId" VARCHAR NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" VARCHAR NOT NULL,
    "doneBy" TEXT,
    "doneAt" TIMESTAMP(3),

    CONSTRAINT "phrases_tasks_pkey" PRIMARY KEY ("taskId","phraseId")
);

-- CreateTable
CREATE TABLE "comments" (
    "id" VARCHAR NOT NULL,
    "workspaceId" VARCHAR NOT NULL,
    "commentableId" VARCHAR,
    "content" TEXT NOT NULL,
    "resolved" BOOLEAN NOT NULL DEFAULT false,
    "commentableType" "Commentable" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "resolvedAt" TIMESTAMP(3),
    "createdBy" VARCHAR NOT NULL,
    "updatedBy" VARCHAR,

    CONSTRAINT "comments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "comment_mentions" (
    "commentId" VARCHAR NOT NULL,
    "accountId" VARCHAR NOT NULL,

    CONSTRAINT "comment_mentions_pkey" PRIMARY KEY ("commentId","accountId")
);

-- CreateTable
CREATE TABLE "notifications" (
    "id" VARCHAR NOT NULL,
    "workspaceId" VARCHAR NOT NULL,
    "recipientAccountId" VARCHAR NOT NULL,
    "senderAccountId" VARCHAR,
    "type" VARCHAR NOT NULL,
    "resourceId" VARCHAR NOT NULL,
    "seen" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "seenAt" TIMESTAMP(3),

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "workspaces"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_revisionId_fkey" FOREIGN KEY ("revisionId") REFERENCES "project_revisions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_parentTaskId_fkey" FOREIGN KEY ("parentTaskId") REFERENCES "tasks"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assignees_tasks" ADD CONSTRAINT "assignees_tasks_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "tasks"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assignees_tasks" ADD CONSTRAINT "assignees_tasks_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "workspace_accounts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "target_language_tasks" ADD CONSTRAINT "target_language_tasks_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "tasks"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "target_language_tasks" ADD CONSTRAINT "target_language_tasks_languageId_fkey" FOREIGN KEY ("languageId") REFERENCES "languages"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "phrases_tasks" ADD CONSTRAINT "phrases_tasks_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "tasks"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "phrases_tasks" ADD CONSTRAINT "phrases_tasks_phraseId_fkey" FOREIGN KEY ("phraseId") REFERENCES "phrases"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "task_commentableId" FOREIGN KEY ("commentableId") REFERENCES "tasks"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "phrase_commentableId" FOREIGN KEY ("commentableId") REFERENCES "phrases"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "workspaces"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comment_mentions" ADD CONSTRAINT "comment_mentions_commentId_fkey" FOREIGN KEY ("commentId") REFERENCES "comments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comment_mentions" ADD CONSTRAINT "comment_mentions_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "workspace_accounts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "workspaces"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_recipientAccountId_fkey" FOREIGN KEY ("recipientAccountId") REFERENCES "workspace_accounts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
