        {/* Date filter and search for project blogs */}
        <div className="flex flex-wrap items-center gap-3">
          <DateFilter filter={blogFilter} onChange={setBlogFilter} />
          <Search
            value={searchInput}
            onChange={handleSearchChange}
            placeholder={`Search ${activeProject.name} notes...`}
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            }
          />
          <button
            type="button"
            onClick={handleClearSearch}
            className="rounded-xl px-3 py-2 text-xs font-semibold transition active:scale-95 text-slate-400 hover:text-slate-200 hover:bg-white/10"
            title="Clear search"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={() => setShowSavedOnly((prev) => !prev)}
            className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition active:scale-95 ${
              showSavedOnly
                ? 'bg-gradient-to-r from-amber-500/30 to-orange-500/30 text-amber-200 ring-1 ring-amber-400/50'
                : 'border border-white/15 bg-slate-900/75 text-slate-300 hover:bg-white/10'
            }`}
          >
            {showSavedOnly ? '★ Showing Saved Only' : '☆ Show Saved Only'}
          </button>
        </div>