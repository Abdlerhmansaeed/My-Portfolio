"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Shield, Zap, Database, CheckCircle2, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "arch", label: "BLoC & State" },
  { id: "perf", label: "Performance" },
  { id: "offline", label: "Offline First" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const codeSnippets: Record<TabId, { file: string; code: string; highlight: string }> = {
  arch: {
    file: "fitness_bloc.dart",
    code: `@injectable
class FitnessBloc extends Bloc<FitnessEvent, FitnessState> {
  final GetNutritionsUseCase _getNutritions;
  
  FitnessBloc(this._getNutritions) : super(FitnessInitial()) {
    on<LoadUserPlan>((event, emit) async {
      emit(FitnessLoading());
      final result = await _getNutritions(event.userId);
      result.fold(
        (failure) => emit(FitnessError(failure.message)),
        (plan) => emit(FitnessLoaded(plan: plan)),
      );
    });
  }
}`,
    highlight: "Clean Architecture (Presentation <-> Domain <-> Data)",
  },
  perf: {
    file: "render_pipeline.dart",
    code: `// Flutter Render Object & Repaint Boundary
class SmoothFeedItem extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return RepaintBoundary(
      child: CustomScrollView(
        physics: const BouncingScrollPhysics(),
        slivers: [
          SliverFillRemaining(
            hasScrollBody: false,
            child: OptimizedVideoPlayer(fps: 60),
          ),
        ],
      ),
    );
  }
}`,
    highlight: "60 FPS GPU rasterization • Zero memory leaks",
  },
  offline: {
    file: "hive_sync_repository.dart",
    code: `@LazySingleton(as: IUserRepository)
class UserRepositoryImpl implements IUserRepository {
  final HiveBox<UserEntity> _localCache;
  final FirebaseFirestore _remoteDb;

  @override
  Future<Either<Failure, User>> getUser() async {
    if (await networkInfo.isConnected) {
      final remote = await _remoteDb.fetchUser();
      await _localCache.put('current_user', remote);
      return Right(remote);
    }
    return Right(_localCache.get('current_user')!);
  }
}`,
    highlight: "Instant cached load with background sync",
  },
};

export function HeroShowcase() {
  const [activeTab, setActiveTab] = useState<TabId>("arch");

  const current = codeSnippets[activeTab];

  return (
    <div className="relative w-full">
      {/* Background Ambient Glow (Disabled on mobile to boost FPS) */}
      <div className="hidden md:block absolute -inset-1 rounded-3xl bg-gradient-to-r from-white/10 via-white/5 to-transparent opacity-70 blur-2xl -z-10" />

      {/* Main Glass Card */}
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-neutral-950/80 shadow-2xl backdrop-blur-xl transition duration-500 hover:border-white/30">
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3.5 sm:px-5 py-3">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-red-500/80" />
            <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-yellow-500/80" />
            <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-emerald-500/80" />
            <span className="ml-1 sm:ml-2 flex items-center gap-1 text-[11px] sm:text-xs font-mono text-neutral-400">
              <Terminal className="h-3 w-3 text-neutral-500" />
              <span className="truncate max-w-[100px] sm:max-w-none">{current.file}</span>
            </span>
          </div>

          {/* Interactive Code Tabs */}
          <div className="flex items-center gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "rounded-lg px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] font-medium transition",
                  activeTab === tab.id
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-neutral-400 hover:bg-white/5 hover:text-neutral-200"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Code Content Window */}
        <div className="p-3.5 sm:p-5 font-mono text-[11px] sm:text-xs leading-relaxed text-neutral-300 overflow-x-auto no-scrollbar">
          <pre className="text-neutral-200">
            <code>
              {current.code.split("\n").map((line, i) => (
                <div key={i} className="table-row">
                  <span className="table-cell select-none pr-3 sm:pr-4 text-right text-neutral-600">
                    {i + 1}
                  </span>
                  <span className="table-cell">{line}</span>
                </div>
              ))}
            </code>
          </pre>
        </div>

        {/* Bottom Feature Bar */}
        <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-3.5 sm:px-5 py-2.5 sm:py-3 text-[10px] sm:text-[11px] text-neutral-400">
          <div className="flex items-center gap-1.5 text-emerald-400 font-medium truncate">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{current.highlight}</span>
          </div>
          <span className="hidden sm:inline-block font-mono text-[10px] text-neutral-500">
            Dart 3.x • Flutter 3.x
          </span>
        </div>
      </div>

      {/* Floating Badge 1 - Performance */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: [-3, 3, -3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-3 right-1 sm:-right-4 z-20 flex items-center gap-1.5 rounded-2xl border border-white/20 bg-neutral-900/90 px-2.5 py-1.5 sm:px-3.5 sm:py-2 shadow-2xl backdrop-blur-md"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        <span className="text-[11px] sm:text-xs font-semibold text-white flex items-center gap-1">
          <Zap className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-yellow-400" /> 60 FPS
        </span>
      </motion.div>

      {/* Floating Badge 2 - Architecture */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: [3, -3, 3] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute -bottom-3 left-1 sm:-left-4 z-20 flex items-center gap-1.5 rounded-2xl border border-white/20 bg-neutral-900/90 px-2.5 py-1.5 sm:px-3.5 sm:py-2 shadow-2xl backdrop-blur-md"
      >
        <Shield className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-blue-400" />
        <span className="text-[11px] sm:text-xs font-semibold text-white">Clean Arch</span>
      </motion.div>

      {/* Floating Badge 3 - Offline / Local DB */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: [-3, 3, -3] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="hidden sm:flex absolute -bottom-5 right-6 z-20 items-center gap-2 rounded-2xl border border-white/20 bg-neutral-900/90 px-3 py-2 shadow-2xl backdrop-blur-xl"
      >
        <Database className="h-3.5 w-3.5 text-orange-400" />
        <span className="text-xs font-semibold text-white">Hive & Firebase Sync</span>
      </motion.div>
    </div>
  );
}
