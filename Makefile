.PHONY: install

INSTALL_DIR := ../koshnarek.com/kinzojump
INSTALL_REPO := ../koshnarek.com
INSTALL_PATH := kinzojump
FILES := index.html kinzo-icon.svg style.css game.js
INSTALL_FILES := $(addprefix $(INSTALL_PATH)/,$(FILES))

install:
	mkdir -p "$(INSTALL_DIR)"
	cp $(FILES) "$(INSTALL_DIR)/"
	git -C "$(INSTALL_REPO)" add -- $(INSTALL_FILES)
	if ! git -C "$(INSTALL_REPO)" diff --cached --quiet -- $(INSTALL_FILES); then \
		git -C "$(INSTALL_REPO)" commit -m "Update Kinzo Jump assets" \
			-m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>" \
			-- $(INSTALL_FILES); \
	fi
	git -C "$(INSTALL_REPO)" push
